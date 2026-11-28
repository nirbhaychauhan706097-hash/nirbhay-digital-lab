import {useEffect,useState} from 'react';
import {Download, X} from 'lucide-react';

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{outcome:'accepted'|'dismissed'; platform:string}>;
};

function isStandalone(){
  return window.matchMedia('(display-mode: standalone)').matches ||
    (navigator as Navigator & {standalone?:boolean}).standalone === true;
}

export default function PWAInstall(){
  const [installEvent,setInstallEvent]=useState<InstallPromptEvent|null>(null);
  const [installed,setInstalled]=useState(false);
  const [helpOpen,setHelpOpen]=useState(false);
  const [ios,setIos]=useState(false);

  useEffect(()=>{
    setInstalled(isStandalone());
    const ua=window.navigator.userAgent.toLowerCase();
    setIos(/iphone|ipad|ipod/.test(ua) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1));
    const onPrompt=(event:Event)=>{
      event.preventDefault();
      setInstallEvent(event as InstallPromptEvent);
    };
    const onInstalled=()=>{setInstalled(true);setInstallEvent(null);setHelpOpen(false);};
    window.addEventListener('beforeinstallprompt',onPrompt);
    window.addEventListener('appinstalled',onInstalled);
    const media=window.matchMedia('(display-mode: standalone)');
    const onDisplayChange=()=>setInstalled(isStandalone());
    media.addEventListener?.('change',onDisplayChange);
    return ()=>{
      window.removeEventListener('beforeinstallprompt',onPrompt);
      window.removeEventListener('appinstalled',onInstalled);
      media.removeEventListener?.('change',onDisplayChange);
    };
  },[]);

  const install=async()=>{
    if(installEvent){
      await installEvent.prompt();
      const choice=await installEvent.userChoice;
      if(choice.outcome==='accepted')setInstalled(true);
      setInstallEvent(null);
      return;
    }
    setHelpOpen(true);
  };

  if(installed)return null;

  return <>
    <button className="pwa-install-trigger" onClick={install} aria-label="Install Nirbhay Digital Lab app">
      <Download size={15}/><span>INSTALL APP</span>
    </button>
    {helpOpen&&<div className="pwa-help-backdrop" role="presentation" onClick={()=>setHelpOpen(false)}>
      <section className="pwa-help" role="dialog" aria-modal="true" aria-labelledby="pwa-help-title" onClick={e=>e.stopPropagation()}>
        <button className="pwa-help-close" onClick={()=>setHelpOpen(false)} aria-label="Close install instructions"><X size={18}/></button>
        <span className="pwa-help-kicker">NIRBHAY / DIGITAL LAB</span>
        <h2 id="pwa-help-title">Add the app to your device.</h2>
        {ios?<>
          <p>On iPhone or iPad, open this website in Safari, then:</p>
          <ol><li>Tap the <b>Share</b> button.</li><li>Choose <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b> to finish.</li></ol>
        </>:<>
          <p>Your browser does not offer the one-tap install prompt right now. Try its install option:</p>
          <ol><li>Open the browser menu <b>⋮</b>.</li><li>Choose <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Confirm the installation.</li></ol>
        </>}
        <p className="pwa-help-note">You can keep using the website normally without installing it.</p>
      </section>
    </div>}
  </>;
}
