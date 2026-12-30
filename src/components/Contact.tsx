import {type FormEvent,useState} from 'react';

const email='riteshbhusare495@gmail.com';
// Netlify adds this field to the static form when it registers the endpoint.
const registered=Boolean(document.querySelector('form[hidden][name="contact"] input[name="form-name"][value="contact"]'));

function draft(form:HTMLFormElement){
  const fields=new FormData(form);
  const body=fields.get('message')+'\r\n\r\n'+fields.get('name')+'\r\n'+fields.get('email');
  window.location.href='mailto:'+email+'?subject=Portfolio%20enquiry&body='+encodeURIComponent(body);
}

function gmail(form:HTMLFormElement|null){
  if(!form?.reportValidity())return;
  const fields=new FormData(form);
  const body=fields.get('message')+'\r\n\r\n'+fields.get('name')+'\r\n'+fields.get('email');
  const params=new URLSearchParams({view:'cm',fs:'1',to:email,su:'Portfolio enquiry',body});
  window.open('https://mail.google.com/mail/?'+params.toString(),'_blank','noopener,noreferrer');
}

export default function Contact(){
  const [copied,setCopied]=useState('');
  const [status,setStatus]=useState<'idle'|'busy'|'sent'|'failed'|'invalid'>('idle');
  async function copyEmail(){
    try {
      await navigator.clipboard.writeText(email);
      setCopied('Copied');
    } catch {
      const range=document.createRange();
      range.selectNodeContents(document.getElementById('address')!);
      const selection=window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      setCopied('Email selected');
    }
    setTimeout(()=>setCopied(''),2400);
  }
  async function send(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(status==='busy')return;
    const form=e.currentTarget;
    const body=new URLSearchParams();
    new FormData(form).forEach((value,key)=>body.set(key,String(value).trim()));
    if(!body.get('name')||!body.get('message')||!body.get('email')){
      setStatus('invalid');
      return;
    }
    if(!registered){
      setStatus('idle');
      draft(form);
      return;
    }
    setStatus('busy');
    const controller=new AbortController();
    const timer=window.setTimeout(()=>controller.abort(),16000);
    try {
      const response=await fetch('/',{
        method:'POST',
        headers:{'Content-Type':'application/x-www-form-urlencoded'},
        body:body.toString(),signal:controller.signal
      });
      if(!response.ok)throw Error('Submission failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    } finally {
      clearTimeout(timer);
    }
  }
  return <section id="contact">
    <div className="wrap contact-grid">
      <div>
        <h2>Get in touch<span>.</span></h2>
        <p>I’m looking for a full-time Cloud or DevOps role in India. If you’re hiring or have a question about my projects, I’d love to hear from you.</p>
        <div className="email">
          <a id="address" href={'mailto:'+email}>{email}</a>
          <button onClick={copyEmail} id="copyEmail" aria-label="Copy email address"><svg aria-hidden="true"><use href="#copy"/></svg></button>
          <span role="status" id="copied">{copied}</span>
        </div>
      </div>
      <form name="contact" action="/" method="post" onSubmit={send} aria-label="Contact Ritesh" aria-busy={status==='busy'}>
        <input type="hidden" name="form-name" value="contact"/>
        <label hidden>Leave this blank<input name="bot-field" autoComplete="off" tabIndex={-1}/></label>
        <fieldset disabled={status==='busy'}>
          <label>Your name<input name="name" autoComplete="name" maxLength={100} required/></label>
          <label>Your email<input type="email" name="email" autoComplete="email" maxLength={254} required/></label>
          <label>Message<textarea rows={4} name="message" maxLength={4000} required/></label>
          <div className="send-options">
            <button className="btn primary" type="submit"><svg aria-hidden="true"><use href="#mail"/></svg>{status==='busy'?'Sending…':registered?'Send message':'Open email draft'}</button>
            {!registered && <button className="btn" type="button" onClick={event=>gmail(event.currentTarget.form)}>Use Gmail</button>}
          </div>
        </fieldset>
        {!registered && <div style={{marginTop:12,color:'var(--muted)'}}>Review your draft and press Send in your email app or Gmail.</div>}
        <div className={'feedback '+status} role="status" aria-live="polite">
          {status==='sent' && 'Thanks for reaching out. Your message was sent.'}
          {status==='failed' && <>Delivery couldn’t be confirmed. Your message is still here. <button type="button" style={{textDecoration:'underline'}} onClick={event=>{const form=event.currentTarget.form;if(form?.reportValidity())draft(form)}}>Open email draft</button></>}
          {status==='invalid' && 'Please fill in your name, email and message.'}
        </div>
      </form>
    </div>
  </section>;
}
