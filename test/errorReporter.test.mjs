import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {kazuDiagnosticRecord,kazuDiagnosticApiOperation} from "../src/services/diagnostics/errorReporter.js";
test("privacy and canonical HTTP status",()=>{
 const event=kazuDiagnosticRecord({code:"HTTP_ERROR",status:403,message:"secret"},{operation:"search",page:"search",transport:"jsonp"});
 assert.deepEqual(event,{version:"2.2.41",page:"search",operation:"search",code:"HTTP_ERROR",status:403,transport:"jsonp",count:1});
 assert.equal(kazuDiagnosticApiOperation("https://x.test/api/video/private?q=secret"),"video");
 assert.equal(kazuDiagnosticRecord({name:"AbortError"}),null);
 const row=new Function(readFileSync(new URL("../deploy/error-logger/Code.gs",import.meta.url),"utf8")+";return kazuLogRow;")();
 assert.equal(row(event,new Date())[6],"HTTP 403 / API request failed");
 assert.equal(row({...event,query:"secret"},new Date()),null);
 assert.equal(row({...event,code:"=IMPORTXML()"},new Date()),null);
});

test("auto-send does not require a checkbox or writable storage, but respects opt-out",()=>{
 const source=readFileSync(new URL("../src/services/diagnostics/errorReporter.js",import.meta.url),"utf8").replaceAll("export function ","function ");
 const create=storage=>new Function("globalThis",source+";return {kazuDiagnosticsEnabled,kazuSetDiagnosticsEnabled};")({localStorage:storage});
 assert.equal(create({getItem:()=>null}).kazuDiagnosticsEnabled(),true);
 assert.equal(create({getItem:()=>"1"}).kazuDiagnosticsEnabled(),false);
 const denied=create({getItem(){throw new Error("storage blocked")},setItem(){throw new Error("storage blocked")}});
 assert.equal(denied.kazuDiagnosticsEnabled(),true);
 denied.kazuSetDiagnosticsEnabled(false);
 assert.equal(denied.kazuDiagnosticsEnabled(),false);
});
