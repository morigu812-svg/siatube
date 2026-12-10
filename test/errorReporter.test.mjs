import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {kazuDiagnosticRecord,kazuDiagnosticApiOperation} from "../src/services/diagnostics/errorReporter.js";
test("privacy and canonical HTTP status",()=>{
 const event=kazuDiagnosticRecord({code:"HTTP_ERROR",status:403,message:"secret"},{operation:"search",page:"search",transport:"jsonp"});
 assert.deepEqual(event,{version:"2.2.38",page:"search",operation:"search",code:"HTTP_ERROR",status:403,transport:"jsonp",count:1});
 assert.equal(kazuDiagnosticApiOperation("https://x.test/api/video/private?q=secret"),"video");
 assert.equal(kazuDiagnosticRecord({name:"AbortError"}),null);
 const row=new Function(readFileSync(new URL("../deploy/error-logger/Code.gs",import.meta.url),"utf8")+";return kazuLogRow;")();
 assert.equal(row(event,new Date())[6],"HTTP 403 / API request failed");
 assert.equal(row({...event,query:"secret"},new Date()),null);
 assert.equal(row({...event,code:"=IMPORTXML()"},new Date()),null);
});
