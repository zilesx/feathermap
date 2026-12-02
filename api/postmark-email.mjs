const serverToken=(process.env.POSTMARK_SERVER_TOKEN||"").trim();
const fromEmail=(process.env.POSTMARK_FROM_EMAIL||"").trim();
const messageStream=(process.env.POSTMARK_MESSAGE_STREAM||"outbound").trim()||"outbound";
const replyTo=(process.env.POSTMARK_REPLY_TO||"").trim();

function escapeHtml(value=""){
  return String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
}

export function emailState(){
  return {
    provider:"postmark",
    configured:Boolean(serverToken&&fromEmail),
    token_configured:Boolean(serverToken),
    from_email:fromEmail||null,
    message_stream:messageStream,
    reply_to:replyTo||null,
  };
}

export function renderNotificationEmail({title,bodyText,actionUrl=null,actionLabel="Open FeatherMap",category="notification",appEnv="production"}){
  const prefix=appEnv&&appEnv!=="production"?"[DEV] ":"";
  const subject=`${prefix}${title}`;
  const safeTitle=escapeHtml(title);
  const safeBody=escapeHtml(bodyText).replaceAll("\n","<br/>");
  const safeCategory=escapeHtml(String(category||"notification").replaceAll("_"," ").toUpperCase());
  const safeActionLabel=escapeHtml(actionLabel);
  const safeUrl=actionUrl&&/^https?:\/\//i.test(actionUrl)?actionUrl:null;
  const textBody=[
    title,
    "",
    bodyText,
    ...(safeUrl?["",`${actionLabel}: ${safeUrl}`]:[]),
    "",
    "— FeatherMap",
    "Manage your notification preferences in Account → Edit profile.",
  ].join("\n");
  const htmlBody=`<!doctype html><html><body style="margin:0;padding:24px;background:#0b130e;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#eef4ee;"><div style="max-width:560px;margin:0 auto;background:#121e17;border:1px solid #2e4235;border-radius:14px;padding:28px;"><div style="font-size:11px;font-weight:800;letter-spacing:.1em;color:#bdf33f;text-transform:uppercase;">FEATHERMAP · ${safeCategory}</div><h1 style="margin:10px 0 14px;font-size:22px;line-height:1.3;color:#f5f9f5;font-family:Georgia,serif;">${safeTitle}</h1><p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#cbd7cd;">${safeBody}</p>${safeUrl?`<p style="margin:0 0 22px;"><a href="${escapeHtml(safeUrl)}" style="display:inline-block;padding:11px 18px;border-radius:8px;background:#bdf33f;color:#0e1a10;font-weight:800;font-size:14px;text-decoration:none;">${safeActionLabel}</a></p>`:""}<hr style="border:0;border-top:1px solid #2a3b31;margin:20px 0 14px;"/><p style="margin:0;font-size:12px;line-height:1.5;color:#8c9d90;">Sent by FeatherMap. Manage email preferences anytime in Account → Edit profile.</p></div></body></html>`;
  return {subject,textBody,htmlBody};
}

export async function sendPostmarkEmail({to,subject,textBody,htmlBody,tag=null,metadata=null}){
  if(!serverToken||!fromEmail){
    throw Object.assign(new Error("Postmark email delivery is not configured"),{status:503,code:"email_not_configured"});
  }
  let response;
  try{
    response=await fetch("https://api.postmarkapp.com/email",{
      method:"POST",
      headers:{
        Accept:"application/json",
        "Content-Type":"application/json",
        "X-Postmark-Server-Token":serverToken,
      },
      body:JSON.stringify({
        From:fromEmail,
        To:to,
        Subject:subject,
        TextBody:textBody,
        HtmlBody:htmlBody,
        MessageStream:messageStream,
        ...(replyTo?{ReplyTo:replyTo}:{}),
        ...(tag?{Tag:tag}:{}),
        ...(metadata?{Metadata:metadata}:{}),
      }),
      signal:AbortSignal.timeout(10_000),
    });
  }catch(cause){
    throw Object.assign(new Error("Could not reach Postmark API"),{status:502,code:"postmark_unreachable",cause});
  }
  const text=await response.text();
  let payload=null;
  try{payload=text?JSON.parse(text):null}catch{payload={Message:text.slice(0,300)}}
  if(!response.ok){
    throw Object.assign(new Error(payload?.Message||`Postmark request failed (${response.status})`),{
      status:502,
      code:"postmark_delivery_failed",
      postmark_error_code:payload?.ErrorCode||null,
    });
  }
  return {
    message_id:payload?.MessageID||null,
    submitted_at:payload?.SubmittedAt||new Date().toISOString(),
    to:payload?.To||to,
  };
}
