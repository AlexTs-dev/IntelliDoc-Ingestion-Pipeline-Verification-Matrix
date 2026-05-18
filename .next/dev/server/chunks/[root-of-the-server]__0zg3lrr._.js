module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/lib/prisma.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$pg$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@prisma/adapter-pg/dist/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__ = __turbopack_context__.i("[externals]/pg [external] (pg, esm_import, [project]/node_modules/pg)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$pg$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$pg$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const prismaClientSingleton = ()=>{
    const pool = new __TURBOPACK__imported__module__$5b$externals$5d2f$pg__$5b$external$5d$__$28$pg$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$pg$29$__["Pool"]({
        connectionString: process.env.DATABASE_URL
    });
    const adapter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$pg$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PrismaPg"](pool);
    return new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]({
        adapter
    });
};
const globalForPrisma = globalThis;
const prisma = globalForPrisma.prismaGlobal ?? prismaClientSingleton();
const __TURBOPACK__default__export__ = prisma;
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prismaGlobal = prisma;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/app/api/process-document/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
const OLLAMA_API_URL = 'http://localhost:11434/api/generate';
const VALID_STATUSES = new Set([
    'AWAITING_INGESTION',
    'AUTO_APPROVED',
    'FLAGGED_FOR_REVIEW',
    'COMMITTED',
    'ARCHIVED'
]);
const VALID_PRIORITIES = new Set([
    'LOW',
    'NORMAL',
    'HIGH',
    'CRITICAL'
]);
function apiError(status, stage, message, details) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: message,
        stage,
        ...details ? {
            details
        } : {}
    }, {
        status
    });
}
function parseOllamaJson(responseText) {
    const trimmed = responseText.trim();
    const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const raw = fenced ? fenced[1].trim() : trimmed;
    return JSON.parse(raw);
}
function normalizeAiOutput(raw) {
    const status = String(raw?.status ?? '').toUpperCase();
    const priority = String(raw?.priority ?? '').toUpperCase();
    const confidenceScore = Number(raw?.confidenceScore);
    if (!VALID_STATUSES.has(status)) {
        throw new Error(`Invalid status "${raw?.status}". Expected one of: ${[
            ...VALID_STATUSES
        ].join(', ')}`);
    }
    if (!VALID_PRIORITIES.has(priority)) {
        throw new Error(`Invalid priority "${raw?.priority}". Expected one of: ${[
            ...VALID_PRIORITIES
        ].join(', ')}`);
    }
    if (!Number.isFinite(confidenceScore) || confidenceScore < 0 || confidenceScore > 1) {
        throw new Error(`Invalid confidenceScore "${raw?.confidenceScore}". Expected a number between 0 and 1.`);
    }
    return {
        status,
        priority,
        confidenceScore
    };
}
async function POST(request) {
    try {
        const body = await request.json();
        const { documentText, documentType } = body;
        if (!documentText) {
            return apiError(400, 'validation', 'Document text content is required.');
        }
        const startTime = Date.now();
        const aiSystemPrompt = `
    You are an automated document parsing engine for a healthcare workflow system.
    Analyze the following document and output STRICTLY a single valid JSON object. 
    Do not include markdown formatting, backticks, or any conversational text.

    Analyze for:
    1. Criticality: If 'bleed', 'complication', 'urgent', or 'critical' appear, set status to 'FLAGGED_FOR_REVIEW' and priority to 'HIGH'. Otherwise 'AUTO_APPROVED' and 'NORMAL'.
    2. Confidence Score: Estimate your extraction accuracy as a float between 0.75 and 0.99.

    Format to return:
    {
      "status": "AUTO_APPROVED" or "FLAGGED_FOR_REVIEW",
      "confidenceScore": 0.92,
      "priority": "NORMAL" or "HIGH"
    }

    Document Content:
    "${documentText.replace(/"/g, '\\"')}"
    `;
        let ollamaResponse;
        try {
            ollamaResponse = await fetch(OLLAMA_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: 'llama3',
                    prompt: aiSystemPrompt,
                    stream: false
                })
            });
        } catch (fetchError) {
            return apiError(502, 'ollama', 'Could not reach Ollama at http://localhost:11434.', fetchError.message);
        }
        if (!ollamaResponse.ok) {
            const bodyText = await ollamaResponse.text();
            return apiError(502, 'ollama', `Ollama request failed (${ollamaResponse.status}).`, bodyText.slice(0, 300));
        }
        const rawData = await ollamaResponse.json();
        if (!rawData?.response) {
            return apiError(502, 'ollama', 'Ollama returned an empty response.', JSON.stringify(rawData).slice(0, 300));
        }
        let cleanJson;
        try {
            cleanJson = normalizeAiOutput(parseOllamaJson(rawData.response));
        } catch (parseError) {
            return apiError(422, 'ai_parse', 'Could not parse a valid workflow JSON object from the model.', parseError.message);
        }
        const processingTime = Date.now() - startTime;
        const dbTransactionRecord = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].$transaction(async (tx)=>{
            const savedDoc = await tx.document.create({
                data: {
                    rawText: documentText,
                    docType: documentType || 'Clinical Summary Log'
                }
            });
            await tx.pipelineTelemetry.create({
                data: {
                    documentId: savedDoc.id,
                    confidenceScore: cleanJson.confidenceScore,
                    wordCount: documentText.split(/\s+/).length,
                    processingMs: processingTime,
                    modelVersion: 'llama3:latest'
                }
            });
            const savedMatrix = await tx.verificationMatrix.create({
                data: {
                    documentId: savedDoc.id,
                    systemStatus: cleanJson.status,
                    priorityLevel: cleanJson.priority
                }
            });
            await tx.auditLog.create({
                data: {
                    documentId: savedDoc.id,
                    action: 'INGESTION_PIPELINE_COMPLETE',
                    performedBy: 'LLAMA3_PARSER_DAEMON',
                    changedTo: cleanJson.status
                }
            });
            return {
                id: savedDoc.id,
                timestamp: savedDoc.createdAt,
                type: savedDoc.docType,
                status: savedMatrix.systemStatus,
                priority: savedMatrix.priorityLevel,
                confidenceScore: cleanJson.confidenceScore,
                wordCount: documentText.split(/\s+/).length,
                processingMs: processingTime
            };
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(dbTransactionRecord, {
            status: 200
        });
    } catch (error) {
        console.error('Ingestion pipeline error:', error);
        const prismaCode = error?.code;
        if (prismaCode?.startsWith('P')) {
            return apiError(500, 'database', 'Database write failed. Confirm PostgreSQL is running and migrations are applied.', error.message);
        }
        return apiError(500, 'unknown', 'An unexpected error occurred during ingestion.', error.message);
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0zg3lrr._.js.map