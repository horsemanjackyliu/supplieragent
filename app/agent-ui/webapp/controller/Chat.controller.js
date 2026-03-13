sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox"
], function (Controller, MessageToast, MessageBox) {
    "use strict";

    return Controller.extend("supplier.agent.ui.controller.Chat", {

        onInit: function () {
            this._threadId = crypto.randomUUID();
            this._selectedFile = null;
        },

        // ── New Chat ──────────────────────────────────────────────────────────
        onNewChat: function () {
            this._threadId = crypto.randomUUID();
            this._selectedFile = null;

            const appModel = this.getOwnerComponent().getModel("appModel");
            appModel.setProperty("/messages", []);
            appModel.setProperty("/invoiceFileName", "");

            this.byId("uploadPanel").setVisible(false);
            this.byId("messageInput").setValue("");
            MessageToast.show("New chat started.");
        },

        // ── Send message ──────────────────────────────────────────────────────
        onSend: function () {
            const input = this.byId("messageInput");
            const message = input.getValue().trim();
            if (!message) return;

            const appModel = this.getOwnerComponent().getModel("appModel");
            const messages = appModel.getProperty("/messages");

            messages.push({
                role: "user",
                content: message,
                htmlContent: this._escapeHtml(message)
            });
            appModel.setProperty("/messages", messages);
            input.setValue("");
            appModel.setProperty("/busy", true);

            fetch("/agent/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    message: message,
                    threadId: this._threadId
                })
            })
            .then(res => {
                if (!res.ok) return res.json().then(e => { throw new Error(e.error?.message || res.statusText); });
                return res.json();
            })
            .then(data => {
                const reply = data.value ?? data;
                const msgs = appModel.getProperty("/messages");
                msgs.push({
                    role: "agent",
                    content: reply,
                    htmlContent: this._formatMarkdown(reply)
                });
                appModel.setProperty("/messages", msgs);
                this._scrollToBottom();
            })
            .catch(err => {
                MessageBox.error("Agent error: " + err.message);
            })
            .finally(() => {
                appModel.setProperty("/busy", false);
            });
        },

        // ── File upload ───────────────────────────────────────────────────────
        onToggleUpload: function () {
            const panel = this.byId("uploadPanel");
            panel.setVisible(!panel.getVisible());
        },

        onFileSelected: function (oEvent) {
            this._selectedFile = oEvent.getParameter("files")[0] || null;
            const appModel = this.getOwnerComponent().getModel("appModel");
            appModel.setProperty("/invoiceFileName", this._selectedFile?.name ?? "");
        },

        onUploadInvoice: function () {
            if (!this._selectedFile) {
                MessageToast.show("Please select a PDF file first.");
                return;
            }

            const file = this._selectedFile;
            const reader = new FileReader();
            reader.onload = (e) => {
                // Send as base64 binary
                const base64 = e.target.result.split(",")[1];
                fetch("/agent/uploadInvoice", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        threadId: this._threadId,
                        fileName: file.name,
                        fileContent: base64,
                        mimeType: file.type || "application/pdf"
                    })
                })
                .then(res => {
                    if (!res.ok) throw new Error(res.statusText);
                    return res.json();
                })
                .then(data => {
                    const reply = data.value ?? data;
                    const appModel = this.getOwnerComponent().getModel("appModel");
                    const msgs = appModel.getProperty("/messages");
                    msgs.push({
                        role: "agent",
                        content: reply,
                        htmlContent: this._formatMarkdown(reply)
                    });
                    appModel.setProperty("/messages", msgs);
                    this.byId("uploadPanel").setVisible(false);
                    MessageToast.show("Invoice uploaded: " + file.name);
                    this._scrollToBottom();
                })
                .catch(err => {
                    MessageBox.error("Upload error: " + err.message);
                });
            };
            reader.readAsDataURL(file);
        },

        onCancelUpload: function () {
            this.byId("uploadPanel").setVisible(false);
            this._selectedFile = null;
            this.byId("fileUploader").clear();
        },

        // ── Helpers ───────────────────────────────────────────────────────────
        _scrollToBottom: function () {
            const list = this.byId("messageList");
            setTimeout(() => {
                const domRef = list.getDomRef();
                if (domRef) domRef.scrollTop = domRef.scrollHeight;
            }, 100);
        },

        _escapeHtml: function (text) {
            return text
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/\n/g, "<br/>");
        },

        _formatMarkdown: function (text) {
            // Simple markdown-to-HTML: bold, code blocks, line breaks
            return text
                .replace(/&/g, "&amp;")
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
                .replace(/`([^`]+)`/g, "<code>$1</code>")
                .replace(/\n/g, "<br/>");
        }
    });
});
