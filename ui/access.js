'use strict';
(() => {
const expectedHash="5313e5bf17148de844ff74be3663d47c6e361ca469b30a36337701233c89a15e";
const form=document.getElementById("access-form");
const gate=document.getElementById("access-gate");
const shell=document.getElementById("app-shell");
function openPanel(){gate.hidden=true;shell.hidden=false;try{sessionStorage.setItem("automorphebuilder-unlocked","1")}catch(_){}}
function closePanel(){gate.hidden=false;shell.hidden=true}
async function digest(value){const bytes=new TextEncoder().encode(value);const hash=await crypto.subtle.digest("SHA-256",bytes);return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join("")}
document.addEventListener("DOMContentLoaded",()=>{let unlocked=false;try{unlocked=sessionStorage.getItem("automorphebuilder-unlocked")==="1"}catch(_){}if(unlocked)openPanel();else closePanel();form.addEventListener("submit",async event=>{event.preventDefault();const input=document.getElementById("access-password");const status=document.getElementById("access-status");const button=form.querySelector('button[type="submit"]');button.disabled=true;status.textContent="Verificando…";try{if(await digest(input.value)===expectedHash){input.value="";status.textContent="";openPanel();document.getElementById("main").focus()}else{input.value="";status.textContent="Senha incorreta. Tente novamente.";input.focus()}}catch(_){status.textContent="Não foi possível verificar a senha neste navegador."}finally{button.disabled=false}})});
})();