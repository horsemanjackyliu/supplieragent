service AgentService @(path: '/agent', requires: 'Supplier') {
    action chat(message: String, threadId: String) returns String;
    action uploadInvoice(
        threadId    : String,
        fileName    : String,
        fileContent : LargeBinary,
        mimeType    : String
    ) returns String;
}
