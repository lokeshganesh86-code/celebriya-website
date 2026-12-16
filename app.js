(()=>{
    const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
    const categories=['All','Birthday','Anniversary','Friendship','Thank You','Congratulations','Wedding','Festival','Good Morning','Good Night','Get Well Soon','Farewell','New Year','New Job','New Home','Baby Shower','Teacher Appreciation','Exam Success','Just Because'];
    const templates=[
      {title:'Birthday sparkle',category:'Birthday',emoji:'🎂',desc:'A bright, joyful celebration.',glow:'#f2a4d4',message:'May your day sparkle with laughter, wonderful surprises and all the little things that make you happy. Here’s to a beautiful year ahead!',headline:'Make a wish!',experience:'gift'},
      {title:'A secret for you',category:'Friendship',emoji:'💌',desc:'A thoughtful note, wrapped in mystery.',glow:'#9b83ff',message:'Just a little reminder that you make ordinary days brighter. Thank you for being exactly who you are. Sending you lots of good energy!',headline:'A note from the heart',experience:'envelope'},
      {title:'Golden moments',category:'Anniversary',emoji:'🥂',desc:'Celebrate a memory worth keeping.',glow:'#e9bf79',message:'Here’s to the memories made, the smiles shared and all the wonderful moments still waiting ahead. Wishing you many more reasons to celebrate!',headline:'To beautiful moments',experience:'cinematic'},
      {title:'You did it!',category:'Congratulations',emoji:'🏆',desc:'A little celebration for a big achievement.',glow:'#80d5e9',message:'Your hard work and determination brought you here. Take a moment to celebrate how far you’ve come. This is only the beginning!',headline:'So proud of you!',experience:'cinematic'},
      {title:'With gratitude',category:'Thank You',emoji:'🌷',desc:'Say thank you in a personal way.',glow:'#eda6b7',message:'Thank you for your kindness and for making a difference. It means more than words can say, and I truly appreciate you.',headline:'Thank you, truly',experience:'envelope'},
      {title:'A day of joy',category:'Festival',emoji:'🪔',desc:'Send warm wishes for the celebration.',glow:'#f1ba72',message:'May this special celebration bring warmth to your home, happiness to your heart and bright new beginnings to your days. Wishing you joy and peace!',headline:'Celebrate the light',experience:'gift'},
      {title:'Just because',category:'Just Because',emoji:'🌌',desc:'No occasion needed to make someone smile.',glow:'#8c9cf4',message:'No special reason, no big occasion. I just wanted to send a little happiness your way and remind you that you matter.',headline:'A little joy for today',experience:'cinematic'},
      {title:'A beautiful beginning',category:'Wedding',emoji:'💍',desc:'Warm wishes for a new chapter.',glow:'#eab9d9',message:'Wishing you a lifetime of laughter, friendship, kindness and adventures together. May every new chapter bring you closer and fill your days with joy.',headline:'To your forever',experience:'gift'},
      {title:'A brighter morning',category:'Good Morning',emoji:'☀️',desc:'Start the day with a little positivity.',glow:'#efc17f',message:'May today bring fresh energy, kind people and small moments that make you smile. Take a deep breath and make this day your own!',headline:'A fresh new day',experience:'envelope'},
      {title:'Rest & recharge',category:'Good Night',emoji:'🌙',desc:'Send a peaceful thought before sleep.',glow:'#8e9de8',message:'Let the day settle, leave the worries behind and give yourself time to rest. Wishing you a peaceful night and a gentle tomorrow.',headline:'Sleep peacefully',experience:'cinematic'},
      {title:'Thinking of you',category:'Get Well Soon',emoji:'🌻',desc:'A little encouragement and care.',glow:'#b6d88d',message:'Sending warm thoughts your way. Take things one step at a time, be gentle with yourself and remember that you are cared for. Wishing you brighter days ahead.',headline:'Sending sunshine',experience:'envelope'},
      {title:'New adventures',category:'Farewell',emoji:'🕊️',desc:'A warm wish for the road ahead.',glow:'#8ed5d0',message:'Every ending opens a door to something new. Wishing you confidence, exciting opportunities and many wonderful moments on the journey ahead.',headline:'Until the next chapter',experience:'cinematic'},
      {title:'Starlight wishes',category:'Birthday',emoji:'🌌',desc:'A dreamy note under a sky full of stars.',glow:'#9f9cff',message:'May this new chapter bring bright ideas, kind people and moments that make you feel truly alive. Keep shining in your own wonderful way.',headline:'Your own constellation',experience:'starlight'},
      {title:'Confetti of joy',category:'Congratulations',emoji:'🎊',desc:'A bright celebration for a milestone.',glow:'#f4b66e',message:'Here is to the effort, courage and care that brought you here. Celebrate this moment — you have earned every bit of joy in it!',headline:'A reason to celebrate',experience:'confetti'},
      {title:'A little heart note',category:'Friendship',emoji:'💖',desc:'A warm surprise for someone special.',glow:'#f08cba',message:'Some people make an ordinary day feel a little lighter. Thank you for being one of those people. Sending a little happiness your way.',headline:'A little heart note',experience:'hearts'},
      {title:'Golden sunrise',category:'Good Morning',emoji:'🌅',desc:'Start the day with a hopeful message.',glow:'#e9bd77',message:'May your morning begin with calm, your day fill with purpose, and your evening end with something worth smiling about.',headline:'A fresh beginning',experience:'fireworks'},
      {title:'Quiet encouragement',category:'Just Because',emoji:'✨',desc:'A gentle reminder to keep going.',glow:'#85cde3',message:'You do not need to have everything figured out today. Take one good step at a time and give yourself credit for the progress you make.',headline:'Keep your light',experience:'starlight'},
      {title:'A year of possibilities',category:'New Year',emoji:'🎇',desc:'A hopeful note for a fresh chapter.',glow:'#f3c46e',message:'May the year ahead bring good discoveries, meaningful friendships, steady progress and plenty of little moments worth celebrating. Here is to new possibilities!',headline:'Hello, new beginnings',experience:'fireworks'},
      {title:'A bright new role',category:'New Job',emoji:'🌟',desc:'Celebrate a new professional chapter.',glow:'#78d5d1',message:'Wishing you confidence as you begin this new chapter. May your ideas be welcomed, your efforts appreciated and each new challenge teach you something valuable.',headline:'Your next chapter starts now',experience:'confetti'},
      {title:'Home, sweet home',category:'New Home',emoji:'🏡',desc:'Warm wishes for a new place to call home.',glow:'#e9b87e',message:'May your new home be filled with peaceful mornings, shared meals, laughter, warm welcomes and memories that make every corner feel special.',headline:'A place for new memories',experience:'hearts'},
      {title:'Tiny wonder',category:'Baby Shower',emoji:'🧸',desc:'A gentle celebration for a growing family.',glow:'#e8a8cf',message:'Wishing your family a season full of wonder, tenderness and happy little moments. May this new chapter be surrounded by love and caring support.',headline:'A little wonder is on the way',experience:'starlight'},
      {title:'For an inspiring teacher',category:'Teacher Appreciation',emoji:'📚',desc:'Say thank you to someone who helps others grow.',glow:'#9d9af4',message:'Thank you for sharing your knowledge, patience and encouragement. The care you put into helping others learn makes a difference that lasts.',headline:'Thank you for helping us grow',experience:'envelope'},
      {title:'One step at a time',category:'Exam Success',emoji:'📖',desc:'Encouragement before a big study milestone.',glow:'#81cde3',message:'Take a steady breath, trust the preparation you have done and focus on one question at a time. Your effort matters, whatever the result.',headline:'You have got this',experience:'starlight'},
      {title:'A small thank-you',category:'Thank You',emoji:'💐',desc:'A thoughtful note for everyday kindness.',glow:'#eca6bd',message:'Your thoughtfulness made an ordinary moment feel brighter. Thank you for showing care in a way that means more than you may realize.',headline:'A little gratitude, just for you',experience:'hearts'},
      {title:'A friendship postcard',category:'Friendship',emoji:'💌',desc:'Celebrate the everyday magic of friendship.',glow:'#d18bd7',message:'Here is to the conversations, shared jokes and ordinary days that become good memories. I am glad our paths crossed.',headline:'Glad to know you',experience:'envelope'},
      {title:'A peaceful evening',category:'Good Night',emoji:'🌙',desc:'A calm message to close the day.',glow:'#8c9ee6',message:'May tonight give you room to pause, rest and let the busy parts of the day settle. Wishing you a peaceful evening.',headline:'A little calm for tonight',experience:'starlight'},
      {title:'A festival of light',category:'Festival',emoji:'🪔',desc:'A warm message for festive gatherings.',glow:'#f2c078',message:'May your celebration be filled with kind company, bright moments and a sense of togetherness. Sending warm wishes to you and your family.',headline:'Let the good moments glow',experience:'fireworks'},
      {title:'A brave new beginning',category:'Farewell',emoji:'🕊️',desc:'Good wishes for a new journey.',glow:'#84d8cf',message:'As you move toward something new, may you carry the best memories with you and find fresh opportunities, kind people and reasons to feel proud.',headline:'On to new horizons',experience:'cinematic'},
      {title:'A day worth remembering',category:'Birthday',emoji:'🎂',desc:'A personalized birthday moment.',glow:'#ef9fc8',message:'May this birthday bring you laughter that lasts, surprises that delight and time with people who make you feel appreciated. Enjoy your special day!',headline:'Today is all about you',experience:'confetti'},
      {title:'Together in every season',category:'Anniversary',emoji:'🌷',desc:'Celebrate a meaningful shared milestone.',glow:'#e5a5c8',message:'Wishing you more days of teamwork, kindness, shared discoveries and simple happiness. May the memories you make together keep growing.',headline:'Here is to your journey',experience:'hearts'},
      {title:'A little courage',category:'Just Because',emoji:'🦋',desc:'A supportive message for a new challenge.',glow:'#8acbdc',message:'New things can take time. Keep asking questions, keep learning and remember that small steps are still progress. You deserve patience as you grow.',headline:'Keep moving at your pace',experience:'starlight'},
      {title:'A warm welcome',category:'New Home',emoji:'🪴',desc:'A friendly note for a fresh address.',glow:'#9dd3a5',message:'Wishing you comfort in every room, good neighbours, cozy corners and many moments that turn this new house into a home.',headline:'Welcome home',experience:'gift'},
      {title:'A bright idea',category:'Congratulations',emoji:'💡',desc:'Celebrate effort, learning and creative thinking.',glow:'#e5c06f',message:'Your curiosity and persistence have brought you to a new milestone. Keep exploring, keep creating and enjoy what you have achieved.',headline:'An idea turned into a milestone',experience:'fireworks'},
      {title:'A note of appreciation',category:'Teacher Appreciation',emoji:'✏️',desc:'Recognize patience and thoughtful guidance.',glow:'#9b9bf2',message:'Thank you for making room for questions, encouraging effort and helping learning feel possible. Your guidance is appreciated.',headline:'You make learning brighter',experience:'envelope'},
      {title:'A beautiful morning',category:'Good Morning',emoji:'🌤️',desc:'A gentle start to a new day.',glow:'#efc47d',message:'May the day ahead offer a fresh perspective, a kind interaction and one small thing that makes you smile. Have a lovely morning.',headline:'A fresh page begins',experience:'starlight'}
    ];
    const key='wishverse.greetings.v1',settingsKey='wishverse.settings.v1';
    const memoriesKey='wishverse.memories.v1',schedulesKey='wishverse.schedules.v1',receivedKey='wishverse.received.v1',feedbackKey='wishverse.feedback.v1';
    let pendingMemoryPhoto='';let activeFeedbackHash='';let selectedReaction='';
    const storedGreetings=read(key,[]);
    let greetings=Array.isArray(storedGreetings)?storedGreetings.filter(g=>g&&typeof g==='object'&&typeof g.id==='string'&&typeof g.message==='string'):[],currentPhoto='',currentPhotoPath='',activeCategory='All',activePage='home',selectedGreeting=null,editingGreetingId=null;
    const accountsKey='wishverse.accounts.v1',sessionKey='wishverse.session.v1';
    let accounts=read(accountsKey,[]),currentUser=read(sessionKey,null),authMode='signin',pendingPage='home';
    let cloudClient=null,backendMode=false,cloudUser=null,backendReady=Promise.resolve(false),cloudProfile=null,cloudShares=[];
    let previousExperience=$('#experience').value;
    if(!Array.isArray(accounts))accounts=[];
    // Security migration: browser-local administrator roles are never trusted.
    // Remove any legacy local admin profile/session from earlier preview builds.
    accounts=accounts.filter(a=>a&&a.role!=='admin');
    safeSet(accountsKey,JSON.stringify(accounts));
    if(currentUser?.role==='admin'){currentUser=null;safeRemove(sessionKey);}
    if(currentUser&&!accounts.some(a=>a.id===currentUser.id&&a.role==='user')){currentUser=null;safeRemove(sessionKey);}
    function safeSet(k,v){try{localStorage.setItem(k,v);return true}catch{return false}}
    function safeRemove(k){try{localStorage.removeItem(k)}catch{}}
    function read(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
    function write(){if(safeSet(key,JSON.stringify(greetings)))return true;toast('Browser storage is unavailable or full. Use Celebriya on HTTPS or free some browser storage.');return false}
    function escapeHTML(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
    function safeImageDataUrl(value){return typeof value==='string'&&value.length<=240000&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(value)?value:''}
    function safeThemeColor(value,fallback='#9b87ff'){return typeof value==='string'&&/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(value)?value:fallback}
    function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2600)}
    function isLocalPreview(){return location.protocol==='file:'||['localhost','127.0.0.1','::1'].includes(location.hostname)}
    function hasCloudAdmin(){return !!(backendMode&&cloudClient&&cloudUser&&['admin','owner'].includes(cloudProfile?.role)&&currentUser?.cloud===true&&['admin','owner'].includes(currentUser?.role))}
    function hasCloudOwner(){return !!(hasCloudAdmin()&&cloudProfile?.role==='owner'&&currentUser?.role==='owner')}
    function authStatus(message,ok=false){const el=$('#authStatus');if(!el)return;el.textContent=message;el.classList.toggle('success',!!ok)}
    function setAuthMode(mode){
      authMode=mode==='signup'?'signup':'signin';
      $$('[data-auth-mode]').forEach(b=>b.classList.toggle('active',b.dataset.authMode===authMode));
      const unavailable=!backendMode&&!isLocalPreview();
      $('#authNameField').style.display=authMode==='signup'?'flex':'none';
      $('#authTitle').textContent=authMode==='signup'?'Create your Celebriya account':'Welcome back.';
      $('#authSubtitle').textContent=authMode==='signup'?'Join Celebriya and start creating personal greetings.':'Sign in to create and manage your greetings.';
      $('#authSubmit').textContent=authMode==='signup'?'Create my account':'Sign in';
      $('#authSubmit').disabled=unavailable;
      $('#authDemoNote').textContent=backendMode?'Connected mode: Supabase authenticates accounts and database policies protect user data.':isLocalPreview()?'Local preview only: accounts stay in this browser and are not secure online accounts. Do not use a real or reused password.':'Secure sign-in is temporarily unavailable. The website owner must connect the authentication service before accounts can be created.';
      $('#authPassword').setAttribute('autocomplete',authMode==='signup'?'new-password':'current-password');
      authStatus(unavailable?'Secure account service is not connected. Please try again later.':'');
    }
    function openAuth(mode='signin',returnPage='home'){pendingPage=returnPage;setAuthMode(mode);$('#authModal').classList.add('show');setTimeout(()=>$('#authEmail').focus(),80)}
    function closeAuth(){ $('#authModal').classList.remove('show');authStatus('');pendingPage='home'; }
    function bytesToBase64(bytes){let binary='';bytes.forEach(b=>binary+=String.fromCharCode(b));return btoa(binary)}
    async function hashPassword(password,saltText,preferredAlgorithm){const canUsePBKDF2=!!(globalThis.crypto&&crypto.subtle);const saltBytes=saltText?Uint8Array.from(atob(saltText),c=>c.charCodeAt(0)):(globalThis.crypto?.getRandomValues?crypto.getRandomValues(new Uint8Array(16)):Uint8Array.from({length:16},()=>Math.floor(Math.random()*256)));const salt=bytesToBase64(saltBytes);if(canUsePBKDF2&&preferredAlgorithm!=='LOCAL-DEMO'){const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);const bits=await crypto.subtle.deriveBits({name:'PBKDF2',salt:saltBytes,iterations:120000,hash:'SHA-256'},key,256);return {salt,hash:bytesToBase64(new Uint8Array(bits)),algorithm:'PBKDF2'}}if(preferredAlgorithm==='PBKDF2')throw new Error('This account was created on HTTPS. Sign in using the hosted Celebriya website.');let value=salt+':'+password;let a=0x811c9dc5,b=0x9e3779b9;for(let round=0;round<6000;round++){for(let i=0;i<value.length;i++){a=Math.imul(a^value.charCodeAt(i),0x01000193);b=Math.imul(b^(value.charCodeAt(i)+i+round),0x85ebca6b)}value=(a>>>0).toString(16)+(b>>>0).toString(16)}return {salt,hash:'demo-'+(a>>>0).toString(16)+(b>>>0).toString(16),algorithm:'LOCAL-DEMO'}}
    function renderAuthUI(){
      const label=currentUser?'Sign out':'Sign in';
      $('#authNavBtn').textContent=currentUser?`Sign out · ${currentUser.name.split(' ')[0]}`:label;
      $('#mobileAuthBtn').textContent=currentUser?`Sign out · ${currentUser.name.split(' ')[0]}`:'Sign in / Create account';
      const allowed=hasCloudAdmin();
      $$('[data-page="admin"]').forEach(b=>{b.hidden=!allowed;b.classList.toggle('admin-active',allowed)});
      const shortcut=$('#adminShortcut');if(shortcut)shortcut.hidden=!allowed;
      const requestCard=$('#adminAccessRequestCard');if(requestCard)requestCard.hidden=!(backendMode&&!!cloudUser&&currentUser?.cloud===true&&currentUser?.role==='user');
      const ownerCard=$('#adminAccessManagementCard');if(ownerCard)ownerCard.hidden=!hasCloudOwner();
      const ownerTag=$('#adminWorkspaceRole');if(ownerTag)ownerTag.textContent=hasCloudOwner()?'Owner · Super Admin':'Administrator';
      const feedbackPanel=$('#admin-feedback-panel');if(feedbackPanel)feedbackPanel.hidden=!hasCloudOwner();
    }
    async function refreshCloudRole(){
      if(!backendMode||!cloudClient||!cloudUser)return false;
      try{
        const {data,error}=await cloudClient.from('user_profiles').select('display_name,role').eq('id',cloudUser.id).maybeSingle();
        if(error||!data||!['user','admin','owner'].includes(data.role)){
          // Fail closed: stale admin UI/session state must never survive a failed role check.
          cloudProfile=null;
          if(currentUser?.cloud)currentUser={...currentUser,role:'user'};
          renderAuthUI();
          return false;
        }
        cloudProfile=data;currentUser={...currentUser,name:data.display_name||currentUser?.name||'Celebriya user',role:data.role,cloud:true};renderAuthUI();
        return ['admin','owner'].includes(data.role);
      }catch{
        cloudProfile=null;
        if(currentUser?.cloud)currentUser={...currentUser,role:'user'};
        renderAuthUI();
        return false;
      }
    }
    async function loadMyAdminAccessStatus(){
      const host=$('#adminAccessRequestStatus'),button=$('#requestAdminAccessBtn');
      if(!host||!button||!backendMode||!cloudUser||currentUser?.role!=='user')return;
      host.textContent='Checking your request status…';button.disabled=true;
      const {data,error}=await cloudClient.from('admin_access_requests').select('id,status,created_at').eq('user_id',cloudUser.id).order('created_at',{ascending:false}).limit(1);
      if(error){host.textContent='Access requests are unavailable until the latest Celebriya database setup is installed.';button.disabled=false;return;}
      const latest=data?.[0];
      if(latest?.status==='pending'){host.textContent='Your request is pending. Only the website owner can approve administrator access.';button.disabled=true;}
      else if(latest?.status==='approved'){host.textContent='Your request was approved. Refresh your account access to activate the administrator role.';button.disabled=true;}
      else if(latest?.status==='rejected'){host.textContent='Your previous request was declined. You may submit a new request with more detail.';button.disabled=false;}
      else{host.textContent='Administrator access is not enabled by default. You may send a request to the website owner.';button.disabled=false;}
    }
    async function submitAdminAccessRequest(){
      if(!backendMode||!cloudUser||currentUser?.role!=='user'){toast('Sign in to your Celebriya account first.');return;}
      const reason=$('#adminAccessReason').value.trim(),button=$('#requestAdminAccessBtn'),status=$('#adminAccessRequestStatus');
      if(reason.length<10||reason.length>500){status.textContent='Please explain your request in 10–500 characters.';return;}
      button.disabled=true;status.textContent='Sending your request…';
      try{const {error}=await cloudClient.rpc('request_wishverse_admin_access',{p_reason:reason});if(error)throw error;$('#adminAccessReason').value='';toast('Your request has been sent to the website owner.');await loadMyAdminAccessStatus();}
      catch(err){status.textContent=err.message||'Your request could not be sent. Please try again later.';button.disabled=false;}
    }
    async function refreshMyAccess(){
      if(!backendMode||!cloudUser)return;
      const status=$('#adminAccessRequestStatus');if(status)status.textContent='Refreshing your account role…';
      try{await completeCloudLogin(cloudUser,false);if(currentUser?.role==='admin'||currentUser?.role==='owner'){toast('Administrator access is active.');go('admin');}else await loadMyAdminAccessStatus();}
      catch(err){if(status)status.textContent=err.message||'Could not refresh account access.';}
    }
    async function loadOwnerAdminRequests(){
      const host=$('#adminAccessRequestsList');if(!host||!hasCloudOwner())return;
      host.textContent='Loading pending requests…';
      const {data,error}=await cloudClient.rpc('owner_list_wishverse_admin_requests');
      if(error){host.textContent='Could not load requests. Check the owner approval functions in the Supabase schema.';return;}
      if(!data?.length){host.innerHTML='<p class="trust-note">There are no pending administrator requests.</p>';return;}
      host.innerHTML=data.map(item=>`<article class="admin-request-row"><div class="admin-request-copy"><strong>${escapeHTML(item.display_name||'Celebriya user')}</strong><small>${escapeHTML(item.email||'Email unavailable')} · ${escapeHTML(new Date(item.created_at).toLocaleString())}</small><p>${escapeHTML(item.reason||'No reason supplied')}</p></div><div class="admin-request-actions"><button class="btn small primary" type="button" data-admin-request-action="approve" data-request-id="${escapeHTML(item.request_id)}">Approve</button><button class="btn small" type="button" data-admin-request-action="reject" data-request-id="${escapeHTML(item.request_id)}">Reject</button></div></article>`).join('');
    }
    async function reviewAdminAccessRequest(requestId,approve){
      if(!hasCloudOwner()){toast('Only the website owner can review administrator requests.');return;}
      const {error}=await cloudClient.rpc('owner_review_wishverse_admin_request',{p_request_id:requestId,p_approve:approve});
      if(error){toast(error.message||'The request could not be reviewed.');return;}
      toast(approve?'Administrator access approved.':'Administrator request rejected.');await loadOwnerAdminRequests();
    }
    function finishLogin(account){currentUser={id:account.id,email:account.email,name:account.name,role:account.role};const sessionSaved=safeSet(sessionKey,JSON.stringify(currentUser));greetings=greetings.map(g=>g.ownerId?g:{...g,ownerId:currentUser.id});write();if(!sessionSaved)toast('Browser storage is blocked. This sign-in will last only while this page remains open.');renderAuthUI();const next=pendingPage||'home';closeAuth();toast(`Welcome${currentUser.name?' back, '+currentUser.name.split(' ')[0]:''}!`);go(next)}
    async function signOut(){if(backendMode&&cloudClient){try{await cloudClient.auth.signOut()}catch{}}currentUser=null;cloudUser=null;cloudProfile=null;window.wishVerseUnlockedThemes=[];safeRemove(sessionKey);renderAuthUI();if(['create','dashboard','admin'].includes(activePage))go('home');toast('You have signed out.')}
    async function initCloudBackend(){
      try{
        const cfgRes=await fetch('/.netlify/functions/runtime-config',{headers:{'Accept':'application/json'},cache:'no-store'});
        if(!cfgRes.ok){if(location.hash.includes('surprise='))toast('This cloud surprise needs the Celebriya cloud backend to be connected.');return false;}
        const cfg=await cfgRes.json();
        if(!cfg.configured||!cfg.supabaseUrl||!cfg.supabaseAnonKey||!window.supabase?.createClient){if(location.hash.includes('surprise='))toast('This cloud surprise needs the Celebriya cloud backend to be connected.');return false;}
        cloudClient=window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
        backendMode=true;
        cloudClient.auth.onAuthStateChange((event)=>{
          if(event==='SIGNED_OUT'){
            currentUser=null;cloudUser=null;cloudProfile=null;window.wishVerseUnlockedThemes=[];safeRemove(sessionKey);renderAuthUI();
            if(activePage==='admin'){activePage='home';$$('.page').forEach(page=>page.classList.toggle('active',page.id==='page-home'));}
          }
        });
        const {data:{session}}=await cloudClient.auth.getSession();
        if(session?.user){await completeCloudLogin(session.user,false);}
        else{currentUser=null;cloudUser=null;safeRemove(sessionKey);renderAuthUI();renderDashboard();}
        $('#authDemoNote').textContent='Connected to Celebriya Cloud. Sign in or create an account to sync greetings across devices.';
        $('#vaultCloudStatus').textContent='CLOUD COLLECTION';$('#themeRedeemStatus').textContent='Cloud collection connected. Enter a reward code provided by the Celebriya administrator.';$('#previewCodesHint').hidden=true;
        $('#adminSaveBadge').innerHTML='<i></i> Global settings sync enabled';
        $('#adminSecurityNotice').innerHTML='<b>Cloud mode active:</b> Supabase Auth and Row Level Security protect account data and administrator writes. Global appearance, greeting records, online templates and theme rewards use the connected database.';
        $('#dashboardDescription').textContent='Your greetings are synchronized to your Celebriya account and can be opened on your other signed-in devices.';
        await loadCloudSiteSettings();
        await loadCloudThemeCatalog();
        await loadCloudTemplates();
        if(location.hash.includes('surprise='))await loadDeepLink();
        return true;
      }catch(err){console.warn('Celebriya secure cloud connection is unavailable.',err);return false;}
    }
    async function completeCloudLogin(user,showToast=true){
      const {data:profile,error}=await cloudClient.from('user_profiles').select('display_name,role').eq('id',user.id).maybeSingle();
      if(error)throw new Error('Your profile could not be loaded. Check the database setup.');
      cloudProfile=profile||{display_name:user.user_metadata?.display_name||user.email?.split('@')[0]||'Celebriya user',role:'user'};
      cloudUser=user;window.wishVerseUnlockedThemes=[];
      currentUser={id:user.id,email:user.email||'',name:cloudProfile.display_name||user.user_metadata?.display_name||'Celebriya user',role:cloudProfile.role||'user',cloud:true};
      safeRemove(sessionKey);renderAuthUI();
      await cleanupExpiredCloudShares();
      await loadCloudGreetings();
      await refreshCloudShares();
      await loadCloudRedeemedThemes();
      await loadCloudSiteSettings();
      renderDashboard();
      if(currentUser?.role==='user')await loadMyAdminAccessStatus();
      if(hasCloudOwner())void renderTrustInbox();
      const next=pendingPage||'home';closeAuth();if(showToast)toast('Welcome to Celebriya Cloud!');go(next);
    }
    async function ensureCloudPhotoPath(item){
      if(item.photoPath)return item.photoPath;
      if(!item.photo||!String(item.photo).startsWith('data:image/'))return null;
      const response=await fetch(item.photo);if(!response.ok)throw new Error('The selected photo could not be prepared for cloud storage.');
      const blob=await response.blob();
      if(blob.size>1200000)throw new Error('Cloud photos must be 1.2 MB or smaller.');
      if(!['image/jpeg','image/png','image/webp'].includes(blob.type))throw new Error('Use a JPG, PNG or WebP photo for cloud sharing.');
      const ext=blob.type==='image/png'?'png':blob.type==='image/webp'?'webp':'jpg';
      const path=`${cloudUser.id}/${crypto.randomUUID()}.${ext}`;
      const {error}=await cloudClient.storage.from('wishverse-media').upload(path,blob,{contentType:blob.type,cacheControl:'3600',upsert:false});
      if(error)throw new Error('Photo upload failed. Check the Celebriya media bucket and storage policies.');
      item.photoPath=path;return path;
    }
    async function cloudPhotoUrl(path,expiresIn=3600){
      if(!path||!backendMode)return '';
      const {data,error}=await cloudClient.storage.from('wishverse-media').createSignedUrl(path,expiresIn);
      if(error)throw new Error('A private photo link could not be created. Check storage read permissions.');
      return data?.signedUrl||'';
    }
    async function loadCloudGreetings(){
      if(!backendMode||!cloudUser)return;
      const {data,error}=await cloudClient.from('greetings').select('id,payload,created_at,updated_at').order('updated_at',{ascending:false}).limit(300);
      if(error){toast('Cloud greetings could not be loaded. Check your database policies.');return;}
      greetings=await Promise.all((data||[]).map(async row=>{
        const item={...row.payload,id:row.id,ownerId:cloudUser.id,createdAt:row.created_at||row.payload?.createdAt,updatedAt:row.updated_at};
        if(item.photoPath){try{item.photoUrl=await cloudPhotoUrl(item.photoPath,3600)}catch(err){console.warn(err)}}
        return item;
      }));
      safeSet(key,JSON.stringify(greetings));renderDashboard();
    }
    async function saveCloudGreeting(item){
      if(!backendMode||!cloudUser)return;
      try{
        if(item.photo&&!String(item.photo).startsWith('http'))await ensureCloudPhotoPath(item);
        const payload={...item};delete payload.ownerId;delete payload.photo;delete payload.photoUrl;
        const {error}=await cloudClient.from('greetings').upsert({id:String(item.id),owner_id:cloudUser.id,payload,updated_at:new Date().toISOString()},{onConflict:'id'});
        if(error)toast('Saved on this device, but cloud sync failed. Check your connection.');
      }catch(err){toast(err.message||'The photo could not be synchronized.');}
    }
    async function deleteCloudGreeting(item){
      if(!backendMode||!cloudUser)return;
      const id=typeof item==='string'?item:item?.id;
      const path=typeof item==='object'?item?.photoPath:null;
      if(path){const {error:storageError}=await cloudClient.storage.from('wishverse-media').remove([path]);if(storageError)console.warn('Cloud photo cleanup failed',storageError)}
      const {error}=await cloudClient.from('greetings').delete().eq('id',String(id)).eq('owner_id',cloudUser.id);
      if(error)toast('Cloud delete failed; this device was updated only.');
    }
    async function cleanupExpiredCloudShares(){
      if(!backendMode||!cloudUser)return;
      const now=new Date().toISOString();
      const {data,error}=await cloudClient.from('shared_greetings').select('token,media_path').eq('owner_id',cloudUser.id).not('expires_at','is',null).lte('expires_at',now).limit(200);
      if(error||!data?.length)return;
      const paths=data.map(row=>row.media_path).filter(Boolean);
      if(paths.length)await cloudClient.storage.from('wishverse-media').remove(paths);
      await cloudClient.from('shared_greetings').delete().in('token',data.map(row=>row.token)).eq('owner_id',cloudUser.id);
    }
    async function loadCloudSiteSettings(){
      if(!backendMode)return;
      const {data,error}=await cloudClient.from('site_settings').select('settings').eq('id','global').maybeSingle();
      if(error||!data?.settings)return;
      const st=data.settings;try{saveSettings(st);restoreSettings();renderHome();}catch(e){console.warn('Could not apply shared settings',e)}
    }
    async function loadCloudThemeCatalog(){
      if(!backendMode)return;
      const {data,error}=await cloudClient.from('theme_catalog').select('id,name,description,config,is_special').eq('is_active',true).order('name');
      if(error){console.warn('Theme catalog unavailable',error);return;}
      if(data?.length){
        window.wishVerseCloudThemes=data;
        data.forEach(item=>{
          try{const normalized=normalizeTheme(item.config);themePresets[item.id]=normalized;codePresets[item.id]=normalized;}catch(err){console.warn('Skipped unsupported cloud theme:',item.id,err)}
          [['#adminTheme',item.id,item.name],['#themePreset',item.id,item.name],...(item.is_special?[['#adminRedeemTheme',item.id,item.name]]:[])].forEach(([selector,value,label])=>{
            const select=$(selector);if(!select||Array.from(select.options).some(option=>option.value===value))return;
            const option=document.createElement('option');option.value=value;option.textContent=label;
            const custom=selector==='#adminTheme'?select.querySelector('option[value="custom"]'):null;
            if(custom)select.insertBefore(option,custom);else select.append(option);
          });
        });
        renderThemeVault();
      }
    }
    async function loadCloudTemplates(){
      if(!backendMode)return;
      const {data,error}=await cloudClient.from('greeting_templates').select('id,title,category,emoji,description,glow,message,headline,experience').eq('is_active',true).order('title').limit(200);
      if(error){console.warn('Online greeting library unavailable',error);return;}
      const byTitle=new Map(templates.map(t=>[t.title.toLowerCase(),t]));
      (data||[]).forEach(row=>{const item={title:row.title,category:row.category||'Just Because',emoji:row.emoji||'✨',desc:row.description||'A thoughtful greeting idea.',glow:row.glow||'#9b87ff',message:row.message||'',headline:row.headline||row.title,experience:row.experience||'gift'};byTitle.set(item.title.toLowerCase(),item)});
      templates.splice(0,templates.length,...byTitle.values());renderHome();if(activePage==='explore')renderExplore();
    }
    async function cloudSignUp(email,password,name){
      const {data,error}=await cloudClient.auth.signUp({email,password,options:{data:{display_name:name},emailRedirectTo:location.origin+location.pathname}});
      if(error)throw error;
      if(!data.session){authStatus('Account created. Check your email to confirm it, then sign in.',true);return;}
      await completeCloudLogin(data.user);
    }
    async function cloudSignIn(email,password){
      const {data,error}=await cloudClient.auth.signInWithPassword({email,password});if(error)throw error;
      await completeCloudLogin(data.user);
    }
    async function upsertCloudSettings(settings){
      if(!hasCloudAdmin()||!await refreshCloudRole())return;
      const {error}=await cloudClient.from('site_settings').upsert({id:'global',settings,updated_by:cloudUser.id,updated_at:new Date().toISOString()},{onConflict:'id'});
      if(error)toast('Settings saved locally, but global publishing failed. Check admin database permissions.');
    }
    const freeThemeIds=new Set(['aurora','emerald','ocean','lavender','mint','twilight']);
    function unlockedThemeIds(){
      if(backendMode&&cloudUser)return Array.isArray(window.wishVerseUnlockedThemes)?window.wishVerseUnlockedThemes:[];
      const saved=read('wishverse.demoUnlockedThemes.v1',[]);return Array.isArray(saved)?saved:[];
    }
    async function loadCloudRedeemedThemes(){
      if(!backendMode||!cloudUser)return;
      const {data,error}=await cloudClient.from('theme_redemptions').select('theme_id').eq('user_id',cloudUser.id).limit(300);
      if(error){console.warn('Could not load redeemed themes',error);return;}
      window.wishVerseUnlockedThemes=[...new Set((data||[]).map(row=>row.theme_id))];renderThemeVault();
    }
    function themeVaultCatalog(){
      if(window.wishVerseCloudThemes?.length)return window.wishVerseCloudThemes.map(t=>({id:t.id,name:t.name,description:t.description||'A special Celebriya atmosphere.',config:t.config,is_special:!!t.is_special}));
      return Object.entries(codePresets).map(([id,config])=>({id,name:config.name,description:'A curated Celebriya theme, ready to personalize your space.',config,is_special:!freeThemeIds.has(id)}));
    }
    function renderThemeVault(){
      const catalog=themeVaultCatalog(),grid=$('#themeVaultGrid');if(!grid)return;const unlocked=new Set(unlockedThemeIds());
      grid.innerHTML=catalog.map(t=>{const c=t.config?.colors||{},locked=t.is_special&&!unlocked.has(t.id),badge=locked?'SPECIAL · LOCKED':t.is_special?'UNLOCKED':'OPEN';return `<article class="vault-theme" style="--vault-a:${escapeHTML(c.accent||'#9b87ff')};--vault-b:${escapeHTML(c.accent2||'#55d7e8')}"><div class="vault-theme-swatch"></div><span class="tag">${badge}</span><h3>${escapeHTML(t.name)}</h3><p>${escapeHTML(t.description)}</p><button class="btn small ${locked?'soft':''}" type="button" ${locked?'data-vault-locked="'+escapeHTML(t.id)+'"':'data-vault-preview="'+escapeHTML(t.id)+'"'}>${locked?'Redeem to unlock':'Preview theme'}</button></article>`}).join('');
      $$('[data-vault-preview]').forEach(btn=>btn.addEventListener('click',()=>{const item=catalog.find(t=>t.id===btn.dataset.vaultPreview);if(!item)return;try{applyThemeConfig(item.config);toast(`${item.name} applied.`)}catch{toast('This theme configuration is invalid.')}}));
      $$('[data-vault-locked]').forEach(btn=>btn.addEventListener('click',()=>{$('#themeRedeemCode').focus();$('#themeRedeemCode').scrollIntoView({behavior:'smooth',block:'center'});toast('Enter a valid Celebriya reward code to unlock this special theme.')}));
    }
    const localPromoCodes={
      'WISH-STARLIGHT':'starlight','WISH-GOLDEN':'obsidian','WISH-SAKURA':'sakura','WISH-NEBULA':'nebula','WISH-OCEAN':'ocean','WISH-EMERALD':'emerald','WISH-SOLAR':'solar','WISH-ARCTIC':'arctic','WISH-COBALT':'cobalt','WISH-CANDY':'candy','WISH-ROSEGOLD':'roseGold','WISH-NOIR':'noir','WISH-TROPICAL':'tropical','WISH-GLACIER':'glacier','WISH-MONO':'monochrome'
    };
    function themeForRedeem(id){return themeVaultCatalog().find(t=>t.id===id)?.config||codePresets[id]||null;}
    async function redeemWishTheme(){
      const field=$('#themeRedeemCode'),status=$('#themeRedeemStatus'),code=field.value.trim().toUpperCase();if(!code){status.textContent='Enter a theme code first.';status.className='theme-code-status error';return;}
      status.textContent='Checking your code…';status.className='theme-code-status';
      try{
        let config=null,themeName='Special theme';
        if(backendMode){
          if(!currentUser){openAuth('signin','vault');throw new Error('Sign in first to redeem a cloud theme code.');}
          const {data,error}=await cloudClient.rpc('redeem_theme_code',{p_code:code});if(error)throw error;
          const result=Array.isArray(data)?data[0]:data;if(!result?.config||!result?.theme_id)throw new Error('This code is invalid, expired, or has reached its redemption limit.');config=result.config;themeName=result.name||config.name||themeName;
          window.wishVerseUnlockedThemes=[...new Set([...(window.wishVerseUnlockedThemes||[]),result.theme_id])];
        }else{
          const generated=read('wishverse.demoThemeCodes.v1',{}),record=generated[code];let slug=(typeof record==='string'?record:record?.themeId)||localPromoCodes[code];
          if(!slug)throw new Error('That preview code is not valid. Try one of the sample codes shown below.');
          if(record&&typeof record==='object'){
            if(record.expiresAt&&Date.parse(record.expiresAt)<=Date.now())throw new Error('This preview code has expired.');
            const max=Math.max(1,Number(record.maxRedemptions)||1),used=Math.max(0,Number(record.redemptionCount)||0);
            if(used>=max)throw new Error('This preview code has reached its redemption limit.');
            record.redemptionCount=used+1;generated[code]=record;if(!safeSet('wishverse.demoThemeCodes.v1',JSON.stringify(generated)))throw new Error('Browser storage is unavailable; this preview code could not be redeemed.');
          }
          config=themeForRedeem(slug);if(!config)throw new Error('This theme pack is not available in the current collection.');themeName=config.name||themeName;
          const unlocked=new Set(unlockedThemeIds());unlocked.add(slug);safeSet('wishverse.demoUnlockedThemes.v1',JSON.stringify([...unlocked]));
        }
        applyThemeConfig(config);renderThemeVault();status.textContent=`Unlocked: ${themeName}. Your theme is now available in your Theme Vault.`;status.className='theme-code-status success';toast(`${themeName} unlocked!`);field.value='';
      }catch(err){status.textContent=err.message||'The code could not be redeemed.';status.className='theme-code-status error';}
    }
    $('#redeemThemeCode').addEventListener('click',redeemWishTheme);$('#themeRedeemCode').addEventListener('keydown',e=>{if(e.key==='Enter')redeemWishTheme()});
    async function generateThemeCode(){
      if(!hasCloudAdmin()||!await refreshCloudRole()){toast('Verified administrator access is required to generate codes.');return;}
      const slug=$('#adminRedeemTheme').value,uses=Math.max(1,Math.min(500,Number($('#adminCodeUses').value)||1)),expiry=$('#adminCodeExpiry').value;
      const expiresAt=expiry?new Date(expiry+'T23:59:59').toISOString():null;
      if(expiresAt&&Date.parse(expiresAt)<=Date.now()){$('#adminRedeemCodeStatus').textContent='Choose an expiry date in the future.';return;}
      let code='';
      if(backendMode){
        const {data,error}=await cloudClient.rpc('admin_create_theme_code',{p_theme_id:slug,p_max_redemptions:uses,p_expires_at:expiresAt});
        if(error){$('#adminRedeemCodeStatus').textContent=error.message;return;}const result=Array.isArray(data)?data[0]:data;code=result?.code||'';
      }else{
        const bytes=crypto.getRandomValues(new Uint8Array(8));const part=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();code=`WV-${part.slice(0,8)}-${part.slice(8)}`;
        const codes=read('wishverse.demoThemeCodes.v1',{});codes[code]={themeId:slug,maxRedemptions:uses,redemptionCount:0,expiresAt};if(!safeSet('wishverse.demoThemeCodes.v1',JSON.stringify(codes))){$('#adminRedeemCodeStatus').textContent='Browser storage is unavailable; this preview code was not saved.';return;}
      }
      if(!code){$('#adminRedeemCodeStatus').textContent='No code was returned. Check your backend configuration.';return;}
      $('#generatedRedeemCode').value=code;$('#copyGeneratedRedeemCode').disabled=false;$('#adminRedeemCodeStatus').textContent=backendMode?'Cloud code created. Copy it now; the full code is not shown again.':'Local preview code created. It works only in this browser and is not secure for public rewards.';
    }
    $('#generateThemeRedeemCode').addEventListener('click',generateThemeCode);
    $('#copyGeneratedRedeemCode').addEventListener('click',async()=>{const value=$('#generatedRedeemCode').value;if(!value)return;try{await navigator.clipboard.writeText(value);toast('Theme code copied.')}catch{window.prompt('Copy this theme code:',value)}});

    $('#authForm').addEventListener('submit',async e=>{
      e.preventDefault();
      const email=$('#authEmail').value.trim().toLowerCase(),password=$('#authPassword').value,name=$('#authName').value.trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){authStatus('Enter a valid email address.');return;}
      if(password.length<10){authStatus('Use a password with at least 10 characters.');return;}
      if(password.length>128){authStatus('Password is too long.');return;}
      const submit=$('#authSubmit');submit.disabled=true;submit.textContent='Please wait…';
      try{
        await backendReady;
        if(backendMode){
          if(authMode==='signup'){if(!name){authStatus('Enter your name to create an account.');return;}await cloudSignUp(email,password,name);}
          else{await cloudSignIn(email,password);}
          return;
        }
        if(!isLocalPreview())throw new Error('Secure sign-in is unavailable because the website authentication service is not connected. Please try again later.');
        if(authMode==='signup'){
          if(!name){authStatus('Enter your name to create an account.');return;}
          if(accounts.some(a=>a.email===email)){authStatus('An account with this email already exists in this browser.');return;}
          const digest=await hashPassword(password);
          const account={id:(crypto.randomUUID?crypto.randomUUID():String(Date.now())),email,name,role:'user',salt:digest.salt,passwordHash:digest.hash,passwordAlgorithm:digest.algorithm,createdAt:new Date().toISOString()};
          accounts.push(account);if(!safeSet(accountsKey,JSON.stringify(accounts)))toast('Browser storage is blocked. This preview account will not persist after closing the page.');finishLogin(account);
        }else{
          const account=accounts.find(a=>a.email===email&&a.role==='user');
          if(!account){authStatus('No local preview account was found. Create an account first.');return;}
          const digest=await hashPassword(password,account.salt,account.passwordAlgorithm);
          if(digest.hash!==account.passwordHash){authStatus('The password does not match this local account.');return;}
          finishLogin(account);
        }
      }catch(err){authStatus(err.message||'Could not complete sign in.');}
      finally{submit.disabled=!backendMode&&!isLocalPreview();submit.textContent=authMode==='signup'?'Create my account':'Sign in';}
    });
    $$('[data-auth-mode]').forEach(b=>b.addEventListener('click',()=>setAuthMode(b.dataset.authMode)));$('#authClose').addEventListener('click',closeAuth);$('#authModal').addEventListener('click',e=>{if(e.target===$('#authModal'))closeAuth()});
    $('#authNavBtn').addEventListener('click',()=>currentUser?signOut():openAuth('signin','home'));$('#mobileAuthBtn').addEventListener('click',()=>{if(currentUser)signOut();else openAuth('signin','home');$('#mobileMenu').classList.remove('open')});
    $('#requestAdminAccessBtn')?.addEventListener('click',()=>void submitAdminAccessRequest());
    $('#refreshAdminAccessBtn')?.addEventListener('click',()=>void refreshMyAccess());
    $('#adminAccessRequestsList')?.addEventListener('click',e=>{const button=e.target.closest('[data-admin-request-action]');if(!button||!hasCloudOwner())return;button.disabled=true;void reviewAdminAccessRequest(button.dataset.requestId,button.dataset.adminRequestAction==='approve').finally(()=>{if(button.isConnected)button.disabled=false;});});
    async function go(page){
      if(!$('#page-'+page))page='home';
      if(['create','dashboard'].includes(page)&&!currentUser){openAuth('signin',page);toast('Sign in or create an account to continue.');return;}
      if(page==='admin'){
        if(!backendMode||!cloudClient||!cloudUser){toast('Administrator settings are locked until secure cloud authentication is configured.');return;}
        try{
          const allowed=await refreshCloudRole();
          if(!allowed){toast('Access denied. This account has not been approved for administrator access.');if(activePage==='admin')go('home');return;}
          if(hasCloudOwner())await loadOwnerAdminRequests();
        }catch{toast('Administrator permission could not be verified. Access remains locked.');return;}
      }
      activePage=page;$$('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+page));
      $$('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
      $('#mobileMenu').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');$('#menuBtn').setAttribute('aria-label','Open menu');$('#menuBtn').textContent='☰';
      window.scrollTo({top:0,behavior:document.documentElement.classList.contains('reduced-motion')?'auto':'smooth'});
      if(page==='dashboard')renderDashboard();if(page==='explore')renderExplore();
    }
    $$('[data-page]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
    $('.brand')?.addEventListener('click',e=>{e.preventDefault();void go('home');});
    $$('[data-showcase]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.showcase;if(k==='birthday'){go('create');$('#occasion').value='Birthday';$('#experience').value='birthday';updatePreview();}else if(k==='experiences'){go('explore');$('#exploreSearch').value='';renderExplore();}else if(k==='vault')go('vault');else if(k==='memories'){if(!currentUser)openAuth('signin','dashboard');else go('dashboard');}}));
    $$('[data-admin-target]').forEach(b=>b.addEventListener('click',()=>{const target=document.getElementById(b.dataset.adminTarget);$$('[data-admin-target]').forEach(x=>x.classList.toggle('active',x===b));if(target)target.scrollIntoView({behavior:document.documentElement.classList.contains('reduced-motion')?'auto':'smooth',block:'start'});}));$$('[data-goto]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.goto==='create'){editingGreetingId=null;$('#saveGreetingBtn').textContent='Save my greeting ✨'}go(b.dataset.goto)}));$('#menuBtn').addEventListener('click',()=>{const menu=$('#mobileMenu');const opened=menu.classList.toggle('open');$('#menuBtn').setAttribute('aria-expanded',String(opened));$('#menuBtn').setAttribute('aria-label',opened?'Close menu':'Open menu');$('#menuBtn').textContent=opened?'✕':'☰'});$('#adminShortcut').addEventListener('click',()=>go('admin'));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#mobileMenu').classList.contains('open')){ $('#mobileMenu').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');$('#menuBtn').setAttribute('aria-label','Open menu');$('#menuBtn').textContent='☰';}if(e.key==='Escape'&&$('#authModal').classList.contains('show'))closeAuth();});
    function cardHTML(t){return `<article class="template-card" data-template="${escapeHTML(t.title)}" style="--glow:${safeThemeColor(t.glow)}"><div><span class="tag">${escapeHTML(t.category)}</span><div class="template-visual">${escapeHTML(t.emoji)}</div></div><div><h3>${escapeHTML(t.title)}</h3><p>${escapeHTML(t.desc)}</p></div></article>`}
    function bindTemplateCards(root){$$(root+' [data-template]').forEach(c=>c.addEventListener('click',()=>loadTemplate(c.dataset.template)))}
    function renderCategories(){const html=categories.map(c=>`<button class="chip ${c==='All'?'active':''}" data-homecat="${escapeHTML(c)}">${escapeHTML(c)}</button>`).join('');$('#homeCategories').innerHTML=html;$$('[data-homecat]').forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.homecat;go('explore');renderExplore()}));$('#exploreFilters').innerHTML=categories.map(c=>`<button class="chip ${c===activeCategory?'active':''}" data-filter="${escapeHTML(c)}">${escapeHTML(c)}</button>`).join('');$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.filter;renderExplore()}))}
    function renderHome(){const featured=templates.slice(0,3);$('#featuredGrid').innerHTML=featured.map(cardHTML).join('');bindTemplateCards('#featuredGrid')}
    function renderExplore(){renderCategories();const q=($('#exploreSearch').value||'').toLowerCase();const list=templates.filter(t=>(activeCategory==='All'||t.category===activeCategory)&&[t.title,t.category,t.desc].join(' ').toLowerCase().includes(q));$('#exploreGrid').innerHTML=list.length?list.map(cardHTML).join(''):'<div class="empty-state" style="grid-column:1/-1"><div class="emoji">🔎</div>No matching greetings. Try another search or occasion.</div>';bindTemplateCards('#exploreGrid')}
    $('#exploreSearch').addEventListener('input',renderExplore);
    function loadTemplate(title){const t=templates.find(x=>x.title===title);if(!t)return;const selected=t.category==='Birthday'?'birthday':t.experience;editingGreetingId=null;$('#saveGreetingBtn').textContent='Save my greeting ✨';$('#occasion').value=t.category;$('#headline').value=t.headline;$('#message').value=t.message;$('#experience').value=selected;previousExperience=selected;updatePreview();go('create');toast('Template added to your studio')}
    const fields=['occasion','experience','recipient','sender','headline','message','designTheme'];
    function updateCharCount(){ $('#charCount').textContent=String($('#message').value.length); }
    fields.forEach(id=>$('#'+id).addEventListener('input',()=>{updatePreview();if(id==='message')updateCharCount()}));
    fields.forEach(id=>$('#'+id).addEventListener('change',updatePreview));
    $('#occasion').addEventListener('change',()=>{if($('#occasion').value==='Birthday')$('#experience').value='birthday';else if($('#experience').value==='birthday')$('#experience').value='gift';previousExperience=$('#experience').value;updatePreview()});
    $('#experience').addEventListener('change',()=>{previousExperience=$('#experience').value;updatePreview()});

    function getForm(){return {occasion:$('#occasion').value,experience:$('#experience').value,recipient:$('#recipient').value.trim(),sender:$('#sender').value.trim(),headline:$('#headline').value.trim()||'A little something for you',message:$('#message').value.trim(),theme:$('#designTheme').value,date:$('#occasionDate').value,photo:currentPhoto,photoPath:currentPhotoPath}}
    function updatePreview(){const d=getForm();$('#previewTo').textContent=d.recipient?'FOR '+d.recipient.toUpperCase():'A MESSAGE FOR YOU';$('#previewTitle').textContent=d.headline;$('#previewMessage').textContent=d.message||'Your personal message will appear here.';$('#previewFrom').textContent='With warm wishes · '+(d.sender||'From you');const previewIcons={gift:'🎁',birthday:'🎂',envelope:'💌',cinematic:'✨',starlight:'🌌',confetti:'🎊',fireworks:'🎆',hearts:'💖','solar-eclipse':'🌑','wish-catcher':'🌠','aurora-paint':'🌌','planet-dive':'🪐','cassette-deck':'📼','heart-lock':'🔐','pop-up-book':'📖','quill-letter':'🪶','balloon-bouquet':'🎈','domino-run':'🎯','cupid-shot':'🏹','prism-rainbow':'💎','red-string':'🧵','message-bottle':'🍾','sparkler-draw':'✨','lantern-bridge':'🏮'};$('#previewSymbol').textContent=previewIcons[d.experience]||'✨';$('#livePreview').className='preview-card'+(d.theme==='rose'?' theme-rose':d.theme==='gold'?' theme-gold':d.theme==='ocean'?' theme-ocean':'');const img=$('#previewPhoto');if(currentPhoto){img.src=currentPhoto;img.style.display='block'}else{img.removeAttribute('src');img.style.display='none'}}
    $('#photoUpload').addEventListener('change',e=>{
      const f=e.target.files?.[0];if(!f)return;
      if(!f.type.startsWith('image/')){toast('Please select a valid image file.');e.target.value='';return}
      if(f.size>1200000){toast('Please choose an image under 1.2 MB for this browser demo.');e.target.value='';return}
      const reader=new FileReader();
      reader.onerror=()=>toast('The selected image could not be read. Please try another file.');
      reader.onload=()=>{
        const image=new Image();
        image.onerror=()=>toast('That image format could not be previewed in this browser.');
        image.onload=()=>{
          const maxSide=960,scale=Math.min(1,maxSide/Math.max(image.naturalWidth,image.naturalHeight));
          const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
          const context=canvas.getContext('2d');if(!context){toast('Photo preview is unavailable in this browser.');return}
          context.drawImage(image,0,0,canvas.width,canvas.height);currentPhoto=canvas.toDataURL('image/jpeg',.72);currentPhotoPath='';updatePreview();toast('Photo added and optimized for browser storage.');
        };
        image.src=reader.result;
      };
      reader.readAsDataURL(f);
    });
    $('#inspireBtn').addEventListener('click',()=>{const ideas={Birthday:'May your day be filled with laughter, unexpected little joys and people who make you feel special. Wishing you a year that brings beautiful surprises!',Anniversary:'Here’s to the memories that make you smile and the new moments still waiting to happen. Wishing you a celebration filled with warmth and happiness!',Friendship:'Some people make life brighter just by being part of it. Thank you for the laughs, the support and all the little moments that mean so much.',Thank:'Your kindness made a real difference. Thank you for your time, thoughtfulness and for being someone I can truly appreciate.',Congratulations:'You worked for this moment, and you deserve to enjoy it. Celebrate your progress and all the possibilities ahead!',Wedding:'May your days together be filled with patience, laughter, shared adventures and a love that keeps growing.',Festival:'Wishing you light in your home, peace in your heart and plenty of reasons to smile throughout the celebration.'};$('#message').value=ideas[$('#occasion').value]||'Sending you warm wishes, good energy and a reminder that you deserve wonderful things. Have a beautiful day!';updateCharCount();updatePreview();toast('A message idea has been added')});
    $('#clearFormBtn').addEventListener('click',()=>{if(!confirm('Clear the current greeting form?'))return;$('#greetingForm').reset();currentPhoto='';currentPhotoPath='';editingGreetingId=null;$('#saveGreetingBtn').textContent='Save my greeting ✨';updateCharCount();updatePreview()});
    $('#greetingForm').addEventListener('submit',e=>{
      e.preventDefault();const d=getForm();if(!d.message){toast('Add a message before saving.');$('#message').focus();return}
      if(editingGreetingId){
        const index=greetings.findIndex(g=>g.id===editingGreetingId);
        if(index>=0){const previous=greetings[index];greetings[index]={...previous,...d,updatedAt:new Date().toISOString()};if(!write()){greetings[index]=previous;return}void saveCloudGreeting(greetings[index]);editingGreetingId=null;$('#saveGreetingBtn').textContent='Save my greeting ✨';toast('Your greeting has been updated!');go('dashboard');return}
        editingGreetingId=null;
      }
      const item={...d,id:(window.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Date.now()),ownerId:currentUser?.id||'',createdAt:new Date().toISOString(),favorite:false};greetings.unshift(item);if(!write()){greetings.shift();return}void saveCloudGreeting(item);toast('Your greeting has been saved!');go('dashboard');
    });
    function launchCelebrationConfetti(){
      const layer=$('#revealConfetti');if(!layer)return;layer.replaceChildren();
      const colors=['#f5d68f','#bda6ff','#83e3ef','#f2a9d0','#ffffff','#a9e5bd'];
      for(let i=0;i<54;i++){
        const bit=document.createElement('i');bit.className='confetti-piece'+(i%4===0?' round':'');
        bit.style.left=(Math.random()*100)+'%';bit.style.setProperty('--confetti-color',colors[i%colors.length]);
        bit.style.setProperty('--confetti-x',((Math.random()-.5)*220)+'px');bit.style.setProperty('--confetti-y',(180+Math.random()*310)+'px');
        bit.style.setProperty('--confetti-rotate',(Math.random()*900-450)+'deg');bit.style.setProperty('--confetti-duration',(2.2+Math.random()*1.8)+'s');bit.style.setProperty('--confetti-delay',(Math.random()*.55)+'s');layer.append(bit);
      }
      setTimeout(()=>{if(layer.isConnected)layer.replaceChildren()},5200);
    }
    function resetCandleRitual(){
      const ritual=$('#cakeRitual');if(!ritual)return;ritual.classList.remove('candles-lit','candles-blown');
      $('#lightCandlesBtn').hidden=false;$('#lightCandlesBtn').disabled=false;$('#blowCandlesBtn').hidden=false;$('#blowCandlesBtn').disabled=true;$('#replayCandlesBtn').hidden=true;
      $('#candleStatus').textContent='First, light the candles and make a wish.';
    }
    function openReveal(item){
      selectedGreeting=item;const allowed=['gift','birthday','envelope','cinematic','starlight','confetti','fireworks','hearts','solar-eclipse','wish-catcher','aurora-paint','planet-dive','cassette-deck','heart-lock','pop-up-book','quill-letter','balloon-bouquet','domino-run','cupid-shot','prism-rainbow','red-string','message-bottle','sparkler-draw','lantern-bridge'];const ex=allowed.includes(item.experience)?item.experience:'gift';
      const icons={gift:'🎁',birthday:'🎂',envelope:'💌',cinematic:'✨',starlight:'🌌',confetti:'🎊',fireworks:'🎆',hearts:'💖','solar-eclipse':'🌑','wish-catcher':'🌠','aurora-paint':'🌌','planet-dive':'🪐','cassette-deck':'📼','heart-lock':'🔐','pop-up-book':'📖','quill-letter':'🪶','balloon-bouquet':'🎈','domino-run':'🎯','cupid-shot':'🏹','prism-rainbow':'💎','red-string':'🧵','message-bottle':'🍾','sparkler-draw':'✨','lantern-bridge':'🏮'};
      const isBirthday=ex==='birthday';
      $('#revealIcon').textContent=icons[ex];$('#revealPrompt').textContent=item.recipient?`${item.recipient}, a little surprise is waiting…`:'A little surprise is waiting…';
      $('#revealedTitle').textContent=item.headline||'A little something for you';$('#revealedTo').textContent=item.recipient?'FOR '+item.recipient.toUpperCase():'';
      $('#revealedText').textContent=item.message||'';$('#revealedFrom').textContent='With warm wishes · '+(item.sender||'Someone thinking of you');
      const photo=$('#revealPhoto'),photoSource=item.photoUrl||item.photo||'';if(photoSource){photo.src=photoSource;photo.hidden=false}else{photo.removeAttribute('src');photo.hidden=true}
      $('#revealStage').dataset.experience=ex;$('#revealStage').dataset.theme=['violet','rose','gold','ocean'].includes(item.theme)?item.theme:'violet';restoreFeedback(item);
      $('#revealStage').classList.remove('opened');$('#cakeRitual').hidden=!isBirthday;resetCandleRitual();$('#revealConfetti').replaceChildren();renderImmersiveExperience(item,ex);$('#revealModal').classList.add('show');requestAnimationFrame(()=>$('#immersiveExperience').querySelectorAll('canvas').forEach(c=>c._wishResize?.()));
    }
    $('#previewRevealBtn').addEventListener('click',()=>openReveal({...getForm()}));
    $('#closeModal').addEventListener('click',()=>{$('#revealModal').classList.remove('show');clearSceneTimers()});
    $('#revealModal').addEventListener('click',e=>{if(e.target.id==='revealModal'){$('#revealModal').classList.remove('show');clearSceneTimers()}});
    $('#openReveal').addEventListener('click',()=>{const stage=$('#revealStage');stage.classList.add('opened');launchCelebrationConfetti();if(stage.dataset.experience!=='birthday')setTimeout(()=>launchCelebrationConfetti(),500)});
    $('#lightCandlesBtn').addEventListener('click',()=>{const ritual=$('#cakeRitual');ritual.classList.remove('candles-blown');ritual.classList.add('candles-lit');$('#lightCandlesBtn').disabled=true;$('#blowCandlesBtn').disabled=false;$('#candleStatus').textContent='The candles are glowing. Close your eyes and make a wish!'});
    $('#blowCandlesBtn').addEventListener('click',()=>{const ritual=$('#cakeRitual');if(!ritual.classList.contains('candles-lit'))return;ritual.classList.remove('candles-lit');ritual.classList.add('candles-blown');$('#blowCandlesBtn').disabled=true;$('#lightCandlesBtn').hidden=true;$('#replayCandlesBtn').hidden=false;$('#candleStatus').textContent='Your wish is in the stars! Let the celebration begin ✨';launchCelebrationConfetti();});
    $('#replayCandlesBtn').addEventListener('click',()=>{resetCandleRitual();$('#revealConfetti').replaceChildren();});

    // Each premium reveal is an interactive, self-contained scene. All actions are tap/keyboard friendly.
    let sceneTimers=[],sceneCleanups=[];
    function clearSceneTimers(){sceneTimers.forEach(t=>{clearTimeout(t);clearInterval(t)});sceneTimers=[];sceneCleanups.forEach(fn=>{try{fn()}catch{}});sceneCleanups=[];}
    function sceneTimer(fn,ms){const t=setTimeout(fn,ms);sceneTimers.push(t);return t;}
    function sceneInterval(fn,ms){const t=setInterval(fn,ms);sceneTimers.push(t);return t;}
    function sceneShell(kicker,title,description,content,status='Try the interaction to reveal the surprise.'){return `<div class="scene-head"><span class="scene-kicker">${kicker}</span><h3>${title}</h3><p>${description}</p></div>${content}<div class="scene-status" data-scene-status role="status">${status}</div>`;}
    function sceneReveal(text,heading='A little wonder, just for you'){return `<div class="scene-hidden-reveal" data-scene-reveal><strong>${heading}</strong><p>${text}</p></div>`;}
    function renderImmersiveExperience(item,ex){
      clearSceneTimers();const host=$('#immersiveExperience');if(!host)return;const msg=escapeHTML(item.message||'A beautiful wish is waiting for you.');const recipient=escapeHTML(item.recipient||'you');const title=escapeHTML(item.headline||'A little something for you');
      host.hidden=false;host.dataset.scene=ex;let html='';
      switch(ex){
        case 'solar-eclipse': html=sceneShell('COSMIC ALIGNMENT','Bring the stars together',`Drag the moon across the sun, or use the alignment button.`, `<div class="scene-sky eclipse-sky" data-eclipse-sky><div class="eclipse-sun"></div><div class="eclipse-corona"></div><div class="eclipse-moon" data-eclipse-moon role="slider" aria-label="Drag moon over the sun" tabindex="0"></div></div><div class="scene-actions"><button class="btn primary" type="button" data-eclipse-align>Align the eclipse</button></div>${sceneReveal(msg,'A message written in the stars')}`); break;
        case 'wish-catcher': html=sceneShell('FIVE LITTLE WISHES','Catch five shooting stars',`Tap each shooting star and collect them in your glowing jar.`, `<div class="star-field" data-star-field>${[1,2,3,4,5].map((n)=>`<button class="star-target" type="button" aria-label="Catch shooting star ${n}" data-star="${n}">✦</button>`).join('')}</div><div class="wish-jar"><span data-jar-stars>✧</span></div><div class="scene-status" data-star-count>0 of 5 stars caught</div>${sceneReveal(msg,'Your wish has become a constellation')}`); break;
        case 'aurora-paint': html=sceneShell('PAINT THE NIGHT','Brush the aurora awake',`Swipe your finger or mouse across the sky. Then reveal the message beneath the lights.`, `<div class="aurora-wrap"><div class="aurora-glow"></div><canvas data-aurora-canvas aria-label="Draw aurora light with your finger or mouse"></canvas></div><div class="scene-actions"><button class="btn primary" type="button" data-aurora-reveal>Reveal the hidden wish</button><button class="btn small" type="button" data-aurora-clear>Clear canvas</button></div>${sceneReveal(msg,'The night is full of your light')}`); break;
        case 'planet-dive': html=sceneShell('A WORLD OF YOUR OWN','Take a little journey',`Tap the planet to dive through its clouds and discover a glowing place made for ${recipient}.`, `<div class="planet-stage" data-planet-stage><div class="planet-orb"><div class="planet-cloud"></div></div><div class="planet-island">${recipient.toUpperCase()}</div></div><div class="scene-actions"><button class="btn primary" type="button" data-planet-zoom>Zoom into your world ↗</button></div>${sceneReveal(msg,'Welcome to your own little universe')}`); break;
        case 'cassette-deck': html=sceneShell('SIDE A · A MIXTAPE FOR YOU','Press play on a good memory',`Insert the mixtape and start the original ambient sound. Your message will scroll across the display.`, `<div class="cassette-stage" data-cassette><div class="cassette-lid"></div><div class="cassette-label">CELEBRIYA · SPECIAL MIX</div><div class="cassette-window"><span class="cassette-reel"></span><span style="color:#e9e4d4;font-size:20px">▶</span><span class="cassette-reel"></span></div><div class="cassette-led" data-cassette-led>READY · A LITTLE MIXTAPE FOR ${recipient.toUpperCase()}</div></div><div class="scene-actions"><button class="btn" type="button" data-cassette-insert>Insert mixtape</button><button class="btn primary" type="button" data-cassette-play disabled>▶ Play mixtape</button></div>${sceneReveal(msg,'A soundtrack for this moment')}`); break;
        case 'heart-lock': html=sceneShell('THE MEMORY VAULT','Unlock a little keepsake',`Set the two dials to the special combination 14 and 02, then open the vault.`, `<div class="lock-stage" data-lock-stage><div class="heart-padlock">🔒</div><div class="lock-dials"><label class="lock-dial">FIRST DIAL<select data-lock-a aria-label="First number"><option>00</option>${Array.from({length:25},(_,i)=>`<option>${String(i+1).padStart(2,'0')}</option>`).join('')}</select></label><label class="lock-dial">SECOND DIAL<select data-lock-b aria-label="Second number"><option>00</option>${Array.from({length:31},(_,i)=>`<option>${String(i+1).padStart(2,'0')}</option>`).join('')}</select></label></div><button class="btn primary" type="button" data-lock-unlock>Unlock the vault</button></div>${sceneReveal(msg,'The vault is open')}`); break;
        case 'pop-up-book': html=sceneShell('A STORY IN THREE PAGES','Turn the page to unfold the magic',`Each page opens a new little scene. Turn through the story to reach your message.`, `<div class="storybook" data-storybook><div class="book-page" data-book-page><span class="book-illustration" data-book-art>🎂</span><strong data-book-title>A day made to celebrate</strong><p data-book-copy>Every wonderful story begins with a little sparkle.</p></div></div><div class="scene-actions"><button class="btn primary" type="button" data-book-next>Turn the page →</button></div>${sceneReveal(msg,'And this is your next chapter')}`); break;
        case 'quill-letter': html=sceneShell('A LETTER, WRITTEN JUST FOR YOU','Let the words find their way',`Start the quill and watch a personal letter appear, one character at a time.`, `<div class="quill-paper"><p data-quill-text aria-live="polite"></p></div><div class="scene-actions"><button class="btn primary" type="button" data-quill-start>✒ Begin writing</button><button class="btn small" type="button" data-quill-skip>Show full letter</button></div>${sceneReveal(msg,'With every word, a little care')}`); break;
        case 'balloon-bouquet': html=sceneShell('POP A LITTLE HAPPINESS','Five balloons, five kind thoughts',`Tap each balloon to pop it and uncover a small reason to celebrate.`, `<div class="balloon-field" data-balloon-field>${['♡','✦','☀','✧','♥'].map((x,i)=>`<button type="button" class="balloon" data-balloon="${i}" aria-label="Pop balloon ${i+1}">${x}</button>`).join('')}</div><div class="balloon-tag" data-balloon-tag>Tap a balloon to begin.</div>${sceneReveal(msg,'The biggest reason is simply you')}`); break;
        case 'domino-run': html=sceneShell('ONE LITTLE NUDGE','Start a chain reaction',`Tap the glowing marble and watch the dominoes fall, the rocket rise and the banner unfold.`, `<div class="domino-track" data-domino-track>${Array.from({length:9},(_,i)=>`<span class="domino" style="--i:${i}"></span>`).join('')}</div><div class="chain-rocket">🚀</div><div class="scene-actions"><button class="btn primary" type="button" data-domino-start>Roll the first marble</button></div>${sceneReveal(msg,'A whole celebration, set in motion')}`); break;
        case 'cupid-shot': html=sceneShell('A LITTLE MAGIC IN THE AIR','Aim for the crystal heart',`Tap the bow to release a sparkling arrow and open the keepsake reveal.`, `<div class="cupid-stage" data-cupid-stage><div class="cupid-bow">🏹</div><div class="cupid-arrow">➶</div><div class="cupid-heart">💎</div></div><div class="scene-actions"><button class="btn primary" type="button" data-cupid-shoot>Pull back & release</button></div>${sceneReveal(msg,'A heart full of good wishes')}`); break;
        case 'prism-rainbow': html=sceneShell('LIGHT, COLOUR & WONDER','Turn the prism to catch the light',`Move the slider to rotate the glass prism, then split the beam into a rainbow.`, `<div class="prism-stage" data-prism-stage><div class="prism-beam"></div><div class="prism-shape" data-prism-shape></div><div class="prism-rays"></div></div><label class="field" style="max-width:350px;margin:12px auto;color:#ded7f4;font-size:11px">Rotate the prism<input type="range" min="-45" max="45" value="0" data-prism-range aria-label="Rotate prism"></label><div class="scene-actions"><button class="btn primary" type="button" data-prism-split>Split the light</button></div>${sceneReveal(msg,'Every colour carries a wish')}`); break;
        case 'red-string': html=sceneShell('TWO STARS, ONE THREAD','Connect the glowing points',`Tap the button to draw a light between two distant stars and reveal the shared keepsake.`, `<div class="string-stage" data-string-stage><span class="string-person">🌟</span><span class="string-line"></span><span class="string-person">✨</span></div><div class="scene-actions"><button class="btn primary" type="button" data-string-connect>Connect the stars</button></div>${sceneReveal(msg,'Some moments bring light closer')}`); break;
        case 'message-bottle': html=sceneShell('A NOTE FROM THE SHORE','A little message washed ashore',`Tap the glass bottle to pop the cork and unroll the glowing parchment.`, `<div class="bottle-beach" data-bottle-beach><button class="glass-bottle" type="button" aria-label="Open the message bottle" data-bottle-open></button><div class="bottle-scroll" data-bottle-scroll><strong>${title}</strong><p>${msg}</p><small>— ${escapeHTML(item.sender||'A friend')}</small></div></div><div class="scene-actions"><button class="btn primary" type="button" data-bottle-open-btn>Open the bottle</button></div>`); break;
        case 'sparkler-draw': html=sceneShell('DRAW WITH A LITTLE LIGHT','Make a trail of stardust',`Draw with your finger or mouse on the dark canvas. Then turn your drawing into a wish.`, `<div class="sparkler-wrap"><canvas data-sparkler-canvas aria-label="Draw a sparkler light trail"></canvas></div><div class="scene-actions"><button class="btn primary" type="button" data-sparkler-reveal>Turn my drawing into a wish</button><button class="btn small" type="button" data-sparkler-clear>Clear drawing</button></div>${sceneReveal(msg,'A wish that shines beyond the page')}`); break;
        case 'lantern-bridge': html=sceneShell('A WALK BENEATH THE STARS','Light the lantern bridge',`Press the button to start lighting lanterns one by one as the two little travellers meet.`, `<div class="bridge-stage" data-bridge-stage><div class="bridge-water"></div><div class="bridge-plank"></div><div class="bridge-lanterns">${Array.from({length:7},()=>'<span class="bridge-lantern"></span>').join('')}</div><span class="bridge-person a">🧑</span><span class="bridge-person b">🧑</span></div><div class="scene-actions"><button class="btn primary" type="button" data-lantern-hold>Press and hold to light ✨</button></div>${sceneReveal(msg,'Two paths meet beneath a thousand lights')}`); break;
        default: host.hidden=true;host.innerHTML='';return;
      }
      host.innerHTML=html;wireScene(host,item,ex);if(ex==='aurora-paint')setupDrawCanvas(host.querySelector('[data-aurora-canvas]'),'aurora');if(ex==='sparkler-draw')setupDrawCanvas(host.querySelector('[data-sparkler-canvas]'),'sparkler');
    }
    function revealScene(host,status){const r=host.querySelector('[data-scene-reveal]');if(r)r.classList.add('show');const s=host.querySelector('[data-scene-status]');if(s)s.textContent=status||'The surprise is revealed!';launchCelebrationConfetti();}
    function setupDrawCanvas(canvas,kind){
      if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;let drawing=false,last=null;
      const paintBase=(w,h)=>{if(kind!=='aurora')return;const g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,'#49e7a2');g.addColorStop(.5,'#7e89ff');g.addColorStop(1,'#e47bd0');ctx.strokeStyle=g;ctx.lineWidth=26;ctx.lineCap='round';ctx.shadowBlur=24;ctx.shadowColor='#7fe8d6';ctx.beginPath();ctx.moveTo(w*.05,h*.7);ctx.bezierCurveTo(w*.25,h*.05,w*.58,h*.95,w*.95,h*.26);ctx.stroke();ctx.shadowBlur=0;};
      const resize=()=>{const rect=canvas.getBoundingClientRect();if(rect.width<5||rect.height<5)return;const dpr=Math.min(devicePixelRatio||1,2),old=canvas.dataset.userDrawing==='yes'?canvas.toDataURL():null;canvas.width=Math.max(1,Math.floor(rect.width*dpr));canvas.height=Math.max(1,Math.floor(rect.height*dpr));ctx.setTransform(dpr,0,0,dpr,0,0);if(old){const img=new Image();img.onload=()=>ctx.drawImage(img,0,0,rect.width,rect.height);img.src=old;}else{ctx.clearRect(0,0,rect.width,rect.height);paintBase(rect.width,rect.height);}};
      const point=e=>{const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top}};
      const down=e=>{drawing=true;last=point(e);canvas.setPointerCapture?.(e.pointerId);};
      const move=e=>{if(!drawing)return;const q=point(e);ctx.beginPath();ctx.moveTo(last.x,last.y);ctx.lineTo(q.x,q.y);ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=kind==='aurora'?24:5;ctx.strokeStyle=kind==='aurora'?'rgba(135,245,204,.78)':'rgba(255,202,116,.95)';ctx.shadowBlur=kind==='aurora'?24:18;ctx.shadowColor=kind==='aurora'?'#6cebc6':'#ffb34e';ctx.stroke();ctx.shadowBlur=0;if(kind==='sparkler'){for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(q.x+(Math.random()-.5)*18,q.y+(Math.random()-.5)*18,Math.random()*2+1,0,Math.PI*2);ctx.fillStyle='#ffe4a2';ctx.fill();}}canvas.dataset.userDrawing='yes';last=q;};
      const stop=()=>{drawing=false;last=null};canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',stop);canvas.addEventListener('pointercancel',stop);canvas._wishResize=resize;
      const observer=window.ResizeObserver?new ResizeObserver(resize):null;if(observer)observer.observe(canvas);else window.addEventListener('resize',resize,{passive:true});
      sceneCleanups.push(()=>{canvas.removeEventListener('pointerdown',down);canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerup',stop);canvas.removeEventListener('pointercancel',stop);if(observer)observer.disconnect();else window.removeEventListener('resize',resize);});
      requestAnimationFrame(resize);
    }
    function playTinyTune(){try{const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;const ctx=new Ctx();const notes=[523.25,659.25,783.99,659.25,587.33,698.46];notes.forEach((hz,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,ctx.currentTime+i*.22);gain.gain.exponentialRampToValueAtTime(.045,ctx.currentTime+i*.22+.025);gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+i*.22+.19);osc.connect(gain).connect(ctx.destination);osc.start(ctx.currentTime+i*.22);osc.stop(ctx.currentTime+i*.22+.2)});setTimeout(()=>ctx.close().catch(()=>{}),1800);}catch{}}
    function wireScene(host,item,ex){
      const status=(v)=>{const el=host.querySelector('[data-scene-status]');if(el)el.textContent=v};
      if(ex==='solar-eclipse'){const sky=host.querySelector('[data-eclipse-sky]'),moon=host.querySelector('[data-eclipse-moon]');let drag=false;const finish=()=>{const a=moon.getBoundingClientRect(),b=host.querySelector('.eclipse-sun').getBoundingClientRect(),d=Math.hypot((a.left+a.width/2)-(b.left+b.width/2),(a.top+a.height/2)-(b.top+b.height/2));if(d<68){sky.classList.add('eclipse-done');revealScene(host,'Totality! The hidden message has appeared.')}else status('Keep guiding the moon toward the glowing sun.');};moon.addEventListener('pointerdown',e=>{drag=true;moon.setPointerCapture(e.pointerId)});moon.addEventListener('pointermove',e=>{if(!drag)return;const r=sky.getBoundingClientRect();moon.style.left=((e.clientX-r.left)/r.width*100)+'%';moon.style.top=((e.clientY-r.top)/r.height*100)+'%'});moon.addEventListener('pointerup',()=>{drag=false;finish()});host.querySelector('[data-eclipse-align]').addEventListener('click',()=>{moon.style.left='50%';moon.style.top='50%';sky.classList.add('eclipse-done');revealScene(host,'The diamond-ring eclipse is complete!')});}
      if(ex==='wish-catcher'){let count=0;host.querySelectorAll('[data-star]').forEach(b=>b.addEventListener('click',()=>{if(b.classList.contains('caught'))return;b.classList.add('caught');count++;host.querySelector('[data-star-count]').textContent=`${count} of 5 stars caught`;host.querySelector('[data-jar-stars]').textContent='✦ '.repeat(count).trim();if(count===5){host.querySelector('.wish-jar').classList.add('filled');revealScene(host,'Five wishes gathered into one bright constellation.')}}));}
      if(ex==='aurora-paint'){host.querySelector('[data-aurora-reveal]').addEventListener('click',()=>revealScene(host,'Your aurora has revealed the wish beneath it.'));host.querySelector('[data-aurora-clear]').addEventListener('click',()=>{const c=host.querySelector('canvas'),ctx=c.getContext('2d');c.dataset.userDrawing='no';ctx.clearRect(0,0,c.width,c.height);status('The sky is clear. Paint a new aurora!')});}
      if(ex==='planet-dive'){const stage=host.querySelector('[data-planet-stage]'),dive=()=>{stage.classList.add('planet-zoomed');revealScene(host,'The camera has arrived at the island made for '+(item.recipient||'you')+'.')};stage.addEventListener('click',dive);host.querySelector('[data-planet-zoom]').addEventListener('click',dive);}
      if(ex==='cassette-deck'){const deck=host.querySelector('[data-cassette]'),play=host.querySelector('[data-cassette-play]'),led=host.querySelector('[data-cassette-led]');let typing=null;host.querySelector('[data-cassette-insert]').addEventListener('click',()=>{deck.classList.add('inserted');play.disabled=false;status('Mixtape inserted. Press play when you are ready.');});play.addEventListener('click',()=>{deck.classList.toggle('playing');const on=deck.classList.contains('playing');play.textContent=on?'Ⅱ Pause mixtape':'▶ Play mixtape';if(on){playTinyTune();let i=0;const text=(item.message||'A little happiness, just for you.').replace(/\s+/g,' ')+' ✦ ';clearSceneTimers();typing=sceneInterval(()=>{led.textContent=text.slice(i)+text.slice(0,i);i=(i+1)%text.length},110);revealScene(host,'A tiny original melody is playing. Your message is scrolling across the deck.')}else{if(typing)clearInterval(typing);status('Mixtape paused. Press play to continue.')}});}
      if(ex==='heart-lock'){host.querySelector('[data-lock-unlock]').addEventListener('click',()=>{const a=host.querySelector('[data-lock-a]').value,b=host.querySelector('[data-lock-b]').value;if(a==='14'&&b==='02'){host.querySelector('[data-lock-stage]').classList.add('unlocked');host.querySelector('.heart-padlock').textContent='🔓';revealScene(host,'The brass heart lock swings open.')}else status('That combination did not open the vault. Try the special date clue: 14 · 02.');});}
      if(ex==='pop-up-book'){const pages=[['🎂','A day made to celebrate','Every wonderful story begins with a little sparkle.'],['🎈','A sky full of possibility','May every new page bring bright colours and kind surprises.'],['🌟','Your story keeps shining','There are so many lovely moments still waiting ahead.']];let page=0;host.querySelector('[data-book-next]').addEventListener('click',()=>{const el=host.querySelector('[data-book-page]');el.classList.add('turning');sceneTimer(()=>{page++;if(page>=pages.length){page=pages.length-1;revealScene(host,'The story reaches its most beautiful page.')}else status(`Page ${page+1} of ${pages.length} — keep turning.`);host.querySelector('[data-book-art]').textContent=pages[page][0];host.querySelector('[data-book-title]').textContent=pages[page][1];host.querySelector('[data-book-copy]').textContent=pages[page][2];el.classList.remove('turning');},480);});}
      if(ex==='quill-letter'){const target=host.querySelector('[data-quill-text]');let index=0,timer=null;const begin=()=>{if(timer)clearInterval(timer);index=0;target.textContent='';const text=item.message||'A little note to remind you that you are appreciated.';timer=sceneInterval(()=>{target.textContent=text.slice(0,index++);if(index>text.length){clearInterval(timer);timer=null;revealScene(host,'The whole letter has been written with care.')}},34)};host.querySelector('[data-quill-start]').addEventListener('click',begin);host.querySelector('[data-quill-skip]').addEventListener('click',()=>{if(timer)clearInterval(timer);timer=null;target.textContent=item.message||'';revealScene(host,'The complete letter is ready to read.');});}
      if(ex==='balloon-bouquet'){const reasons=['Your kindness','Your bright ideas','Your sense of wonder','The joy you share','The way you make moments matter'];let count=0;host.querySelectorAll('[data-balloon]').forEach((b,i)=>b.addEventListener('click',()=>{if(b.classList.contains('popped'))return;b.classList.add('popped');count++;host.querySelector('[data-balloon-tag]').textContent=reasons[i];status(`${count} of 5 balloons popped.`);if(count===5)revealScene(host,'All five little reasons led to this big wish.')}));}
      if(ex==='domino-run'){host.querySelector('[data-domino-start]').addEventListener('click',()=>{const track=host.querySelector('[data-domino-track]');track.classList.remove('running');void track.offsetWidth;track.classList.add('running');status('The dominoes are falling… the rocket is on its way!');sceneTimer(()=>revealScene(host,'A chain reaction of good things is heading your way.'),2600);});}
      if(ex==='cupid-shot'){const stage=host.querySelector('[data-cupid-stage]'),bow=host.querySelector('.cupid-bow');let startX=0,pulling=false;const shoot=()=>{stage.classList.add('shot');revealScene(host,'The crystal heart has burst into a shower of warm wishes.')};bow.addEventListener('pointerdown',e=>{pulling=true;startX=e.clientX;bow.setPointerCapture(e.pointerId)});bow.addEventListener('pointermove',e=>{if(!pulling)return;const pull=Math.max(0,Math.min(45,startX-e.clientX));bow.style.transform=`translateX(${-pull/3}px) rotate(${-10-pull/2}deg)`});bow.addEventListener('pointerup',()=>{if(!pulling)return;pulling=false;bow.style.transform='';shoot()});host.querySelector('[data-cupid-shoot]').addEventListener('click',shoot);}
      if(ex==='prism-rainbow'){const stage=host.querySelector('[data-prism-stage]'),shape=host.querySelector('[data-prism-shape]'),range=host.querySelector('[data-prism-range]');range.addEventListener('input',()=>{shape.style.setProperty('--prism-angle',range.value+'deg')});host.querySelector('[data-prism-split]').addEventListener('click',()=>{stage.classList.add('split');revealScene(host,'The white beam has become a full spectrum of wishes.');});}
      if(ex==='red-string'){const stage=host.querySelector('[data-string-stage]'),line=host.querySelector('.string-line'),a=host.querySelector('.string-person:first-child'),b=host.querySelector('.string-person:last-child');let dragging=false;const connect=()=>{stage.classList.add('connected');revealScene(host,'The golden-red thread has connected the two distant stars.')};a.addEventListener('pointerdown',e=>{dragging=true;a.setPointerCapture(e.pointerId)});a.addEventListener('pointermove',e=>{if(!dragging)return;const r=stage.getBoundingClientRect(),end=b.getBoundingClientRect();const x=Math.max(0,Math.min(r.width,e.clientX-r.left));line.style.left='21%';line.style.width=Math.max(0,x-r.width*.21)+'px';line.style.right='auto';if(e.clientX>=end.left-10)line.style.filter='drop-shadow(0 0 9px #ff82bd)'});a.addEventListener('pointerup',e=>{dragging=false;const r=b.getBoundingClientRect();if(e.clientX>=r.left-24)connect();else{line.style.width='';line.style.filter=''}});host.querySelector('[data-string-connect]').addEventListener('click',connect);}
      if(ex==='message-bottle'){const open=()=>{host.querySelector('[data-bottle-open]').classList.add('opened');host.querySelector('[data-bottle-scroll]').classList.add('show');status('The cork has popped and the parchment has unfolded.');};host.querySelector('[data-bottle-open]').addEventListener('click',open);host.querySelector('[data-bottle-open-btn]').addEventListener('click',open);}
      if(ex==='sparkler-draw'){host.querySelector('[data-sparkler-reveal]').addEventListener('click',()=>revealScene(host,'Your sparkler trail has transformed into this personal wish.'));host.querySelector('[data-sparkler-clear]').addEventListener('click',()=>{const c=host.querySelector('canvas');c.dataset.userDrawing='no';c.getContext('2d').clearRect(0,0,c.width,c.height);status('A fresh dark canvas. Draw another trail of light!')});}
      if(ex==='lantern-bridge'){const stage=host.querySelector('[data-bridge-stage]'),btn=host.querySelector('[data-lantern-hold]'),lanterns=[...host.querySelectorAll('.bridge-lantern')];let i=0,timer=null;const start=()=>{if(timer)return;stage.classList.add('walking');timer=sceneInterval(()=>{if(i<lanterns.length){lanterns[i++].classList.add('lit');}else{clearInterval(timer);timer=null;revealScene(host,'The two travellers meet beneath the lantern glow.');}},380)};const stop=()=>{if(timer){clearInterval(timer);timer=null}};btn.addEventListener('pointerdown',start);btn.addEventListener('pointercancel',stop);btn.addEventListener('click',()=>{start()});}
    }

    $('#copyRevealedMessage').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#revealedText').textContent);toast('Greeting message copied!')}catch{window.prompt('Copy this greeting message:',$('#revealedText').textContent)}});
    $('#shareAgainBtn').addEventListener('click',()=>{if(selectedGreeting)share(selectedGreeting)});
    function encodeBase64Url(value){
      const bytes=new TextEncoder().encode(value);let binary='';
      bytes.forEach(byte=>binary+=String.fromCharCode(byte));
      return btoa(binary).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
    }
    function decodeBase64Url(value){
      const base=value.replace(/-/g,'+').replace(/_/g,'/');
      const padded=base+'='.repeat((4-base.length%4)%4);
      const binary=atob(padded);const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    }
    function shareLink(item){
      // Photos are intentionally excluded from the URL; image sharing needs cloud storage.
      const payload={v:3,occasion:String(item.occasion||'').slice(0,40),experience:['gift','birthday','envelope','cinematic','starlight','confetti','fireworks','hearts','solar-eclipse','wish-catcher','aurora-paint','planet-dive','cassette-deck','heart-lock','pop-up-book','quill-letter','balloon-bouquet','domino-run','cupid-shot','prism-rainbow','red-string','message-bottle','sparkler-draw','lantern-bridge'].includes(item.experience)?item.experience:'gift',recipient:String(item.recipient||'').slice(0,40),sender:String(item.sender||'').slice(0,40),headline:String(item.headline||'A little something for you').slice(0,70),message:String(item.message||'').slice(0,700),theme:['violet','rose','gold','ocean'].includes(item.theme)?item.theme:'violet',date:String(item.date||'').slice(0,20)};
      const token=encodeBase64Url(JSON.stringify(payload));
      if(token.length>8500)throw new Error('This greeting is too large to share as a link. Shorten the message.');
      return location.href.split('#')[0]+'#wish='+token;
    }
    function publicSharePayload(item){return {v:3,occasion:String(item.occasion||'Greeting').slice(0,40),experience:['gift','birthday','envelope','cinematic','starlight','confetti','fireworks','hearts','solar-eclipse','wish-catcher','aurora-paint','planet-dive','cassette-deck','heart-lock','pop-up-book','quill-letter','balloon-bouquet','domino-run','cupid-shot','prism-rainbow','red-string','message-bottle','sparkler-draw','lantern-bridge'].includes(item.experience)?item.experience:'gift',recipient:String(item.recipient||'').slice(0,40),sender:String(item.sender||'').slice(0,40),headline:String(item.headline||'A little something for you').slice(0,70),message:String(item.message||'').slice(0,700),theme:['violet','rose','gold','ocean'].includes(item.theme)?item.theme:'violet',date:String(item.date||'').slice(0,20)}}
    async function createCloudSurpriseLink(item){
      if(!backendMode||!cloudUser)return null;
      const bytes=crypto.getRandomValues(new Uint8Array(18));const token=Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
      const payload=publicSharePayload(item);let lifetimeDays=90,mediaPath=null;
      if(item.photoPath||item.photo){
        const sourcePath=await ensureCloudPhotoPath(item);
        if(sourcePath){
          const ext=(sourcePath.split('.').pop()||'jpg').replace(/[^a-z0-9]/gi,'').toLowerCase()||'jpg';
          mediaPath=`${cloudUser.id}/shared/${token}.${ext}`;
          const {error:copyError}=await cloudClient.storage.from('wishverse-media').copy(sourcePath,mediaPath);
          if(copyError)throw new Error('The photo could not be prepared for this share. Check private media copy permissions.');
          try{payload.photoUrl=await cloudPhotoUrl(mediaPath,30*24*60*60);lifetimeDays=30;}
          catch(err){await cloudClient.storage.from('wishverse-media').remove([mediaPath]);throw err;}
        }
      }
      const expiry=new Date(Date.now()+lifetimeDays*24*60*60*1000).toISOString();
      const {error}=await cloudClient.from('shared_greetings').insert({token,owner_id:cloudUser.id,payload,media_path:mediaPath,is_active:true,expires_at:expiry});
      if(error){if(mediaPath){const {error:cleanupError}=await cloudClient.storage.from('wishverse-media').remove([mediaPath]);if(cleanupError)console.warn('Could not clean up an unlinked share image',cleanupError)}throw new Error('Cloud surprise link could not be created. Check the shared_greetings table and Row Level Security policies.');}
      return location.href.split('#')[0]+'#surprise='+token;
    }
    async function share(item){
      const isPublicHttps=location.protocol==='https:'&&!['localhost','127.0.0.1',''].includes(location.hostname);
      if(!isPublicHttps){toast('Publish Celebriya on a public HTTPS address before sharing this surprise.');return}
      let url,usedCloud=false,portableFallback=false;
      try{const cloudUrl=await createCloudSurpriseLink(item);if(cloudUrl){url=cloudUrl;usedCloud=true}else{url=shareLink(item)}}
      catch(err){
        if(item.photo||item.photoPath){try{url=shareLink(item);portableFallback=true;toast('Cloud photo sharing is unavailable. A text-only cross-device link will be shared instead.')}catch(linkErr){toast(linkErr.message||err.message);return}}
        else{try{url=shareLink(item);portableFallback=true;toast('Cloud link service is unavailable. A portable text-only link will be shared instead.')}catch(linkErr){toast(linkErr.message||err.message);return}}
      }
      if(usedCloud)void refreshCloudShares();
      const cloudExpiryDays=(item.photoPath||(typeof item.photo==='string'&&item.photo.startsWith('data:image/')))?30:90;
      const text=`A greeting for ${item.recipient||'you'} — made with Celebriya`;
      if(navigator.share){
        try{await navigator.share({title:item.headline||'A Celebriya greeting',text,url});}
        catch(err){if(err.name==='AbortError')return;try{window.prompt('Copy this shareable greeting link:',url)}catch{} }
      }else if(navigator.clipboard&&navigator.clipboard.writeText){
        try{await navigator.clipboard.writeText(url);toast(usedCloud?`Cloud surprise link copied! It expires in ${cloudExpiryDays} days.`:'Shareable greeting link copied! It can be opened on another phone or computer.');}
        catch{window.prompt('Copy this shareable greeting link:',url)}
      }else{window.prompt('Copy this shareable greeting link:',url)}
      if((item.photo||item.photoPath)&&(!usedCloud||portableFallback))toast('The shared portable link contains text only. Connect Celebriya Cloud to include a photo.');else if((item.photoPath||(typeof item.photo==='string'&&item.photo.startsWith('data:image/')))&&usedCloud)toast('Your photo is shared through a private, time-limited link.');
    }
    $('#sharePreviewBtn').addEventListener('click',()=>{const d=getForm();if(!d.message){toast('Add a message before sharing.');$('#message').focus();return}share(d)});
    $('#checkShareLinkBtn').addEventListener('click',async()=>{const box=$('.share-readiness'),status=$('#shareCompatibilityStatus'),d=getForm();if(!d.message){status.textContent='Add a message first, then check your greeting link.';box.classList.remove('ready');return}const isPublicHttps=location.protocol==='https:'&&!['localhost','127.0.0.1',''].includes(location.hostname);if(!isPublicHttps){status.textContent='Not ready yet: publish this site to a public HTTPS address first.';box.classList.remove('ready');return}try{await backendReady;const url=shareLink(d),hasPhoto=!!(d.photo||d.photoPath);let mode=backendMode&&cloudUser?'Cloud link with account/device sharing': 'Portable text link';if(hasPhoto)mode=backendMode&&cloudUser?'Cloud photo link can be created after upload':'Text only; connect Cloud to include the photo';status.textContent=`Ready for another phone or computer · ${mode} · ${Math.ceil(url.length/1000)/10} KB portable fallback`;box.classList.add('ready')}catch(err){status.textContent=err.message;box.classList.remove('ready')}});
    function renderCloudShares(){
      const list=$('#sharedLinksList'),status=$('#sharedLinksStatus');if(!list||!status)return;
      if(!backendMode||!cloudUser){status.textContent='LOCAL MODE';list.innerHTML='<p class="hint">Cloud link history and revoke controls appear after Supabase is connected and you sign in.</p>';return;}
      status.textContent='CLOUD LINKS';
      if(!cloudShares.length){list.innerHTML='<p class="hint">No cloud surprise links yet. Share a greeting to create one.</p>';return;}
      const now=Date.now();
      list.innerHTML=cloudShares.map(row=>{const expired=row.expires_at&&Date.parse(row.expires_at)<=now;const state=!row.is_active?'Revoked':expired?'Expired':'Active';const stateClass=!row.is_active?'revoked':expired?'expired':'';const title=row.payload?.headline||'A Celebriya surprise';const date=row.created_at?new Date(row.created_at).toLocaleDateString():'Recently created';return `<article class="shared-link-row"><div class="shared-link-meta"><strong>${escapeHTML(title)}</strong><small>${date}${row.media_path?' · Includes photo':''}</small><div class="shared-link-state ${stateClass}">${state}${row.expires_at?' · Expires '+new Date(row.expires_at).toLocaleDateString():''}</div></div><div class="shared-link-actions"><button class="btn small" type="button" data-copy-share="${escapeHTML(row.token)}" ${!row.is_active||expired?'disabled':''}>Copy link</button><button class="btn small" type="button" data-revoke-share="${escapeHTML(row.token)}" ${!row.is_active||expired?'disabled':''}>Revoke</button></div></article>`}).join('');
      $$('[data-copy-share]').forEach(btn=>btn.addEventListener('click',async()=>{const token=btn.dataset.copyShare;const url=location.href.split('#')[0]+'#surprise='+token;try{await navigator.clipboard.writeText(url);toast('Surprise link copied.')}catch{window.prompt('Copy this surprise link:',url)}}));
      $$('[data-revoke-share]').forEach(btn=>btn.addEventListener('click',()=>void revokeCloudShare(btn.dataset.revokeShare)));
    }
    async function refreshCloudShares(){
      if(!backendMode||!cloudUser){cloudShares=[];renderCloudShares();return;}
      const {data,error}=await cloudClient.from('shared_greetings').select('token,payload,media_path,is_active,expires_at,created_at').eq('owner_id',cloudUser.id).order('created_at',{ascending:false}).limit(100);
      if(error){console.warn("Could not load the user share history",error);$('#sharedLinksList').innerHTML='<p class="hint">Share history could not be loaded. Check the shared_greetings table policies.</p>';return;}
      cloudShares=data||[];renderCloudShares();
    }
    async function revokeCloudShare(token){
      const share=cloudShares.find(row=>row.token===token);if(!share||!cloudUser)return;
      if(!confirm('Revoke this surprise link? Anyone with it will no longer be able to open the greeting.'))return;
      const {error}=await cloudClient.from('shared_greetings').update({is_active:false}).eq('token',token).eq('owner_id',cloudUser.id);
      if(error){toast('The surprise link could not be revoked.');return;}
      if(share.media_path){const {error:mediaError}=await cloudClient.storage.from('wishverse-media').remove([share.media_path]);if(mediaError)console.warn('Could not remove shared photo copy',mediaError)}
      toast('Surprise link revoked.');await refreshCloudShares();
    }
    function renderDashboard(){if(!currentUser){$('#savedGrid').innerHTML='';$('#statTotal').textContent='0';$('#statRecent').textContent='0';$('#statFavorites').textContent='0';renderCloudShares();return}renderCloudShares();const owned=greetings.filter(g=>g.ownerId===currentUser.id);const q=($('#dashboardSearch').value||'').toLowerCase();const filter=$('#savedFilter')?.value||'all';const list=owned.filter(g=>(filter!=='favorites'||g.favorite)&&[g.headline,g.recipient,g.occasion,g.message].join(' ').toLowerCase().includes(q));$('#statTotal').textContent=owned.length;const weekAgo=Date.now()-7*24*60*60*1000;$('#statRecent').textContent=owned.filter(g=>{const time=Date.parse(g.createdAt||'');return Number.isFinite(time)&&time>=weekAgo}).length;$('#statFavorites').textContent=owned.filter(g=>g.favorite).length;$('#savedGrid').innerHTML=list.length?list.map(g=>`<article class="saved-card"><div class="saved-emoji">${g.experience==='gift'?'🎁':g.experience==='envelope'?'💌':'✨'}</div><span class="tag">${escapeHTML(g.occasion)}</span><h3>${escapeHTML(g.headline)}</h3><p>${g.recipient?'For '+escapeHTML(g.recipient):'Personal greeting'} · ${new Date(g.createdAt).toLocaleDateString()}</p><div class="saved-actions"><button class="btn primary" data-open="${escapeHTML(g.id)}">Open</button><button class="btn" data-share="${escapeHTML(g.id)}">Share</button><button class="btn" data-fav="${escapeHTML(g.id)}">${g.favorite?'♥':'♡'}</button><button class="btn" data-edit="${escapeHTML(g.id)}">Edit</button><button class="btn" data-delete="${escapeHTML(g.id)}">Delete</button></div></article>`).join(''):'<div class="empty-state" style="grid-column:1/-1"><div class="emoji">✦</div><b>No greetings saved yet.</b><p>Create your first greeting and it will appear here.</p><button class="btn primary" data-goto="create">Create a greeting</button></div>';
      $$('[data-open]').forEach(b=>b.addEventListener('click',()=>{const g=greetings.find(x=>x.id===b.dataset.open);if(g)openReveal(g)}));$$('[data-share]').forEach(b=>b.addEventListener('click',()=>{const g=greetings.find(x=>x.id===b.dataset.share);if(g)share(g)}));$$('[data-fav]').forEach(b=>b.addEventListener('click',()=>{const g=greetings.find(x=>x.id===b.dataset.fav);if(g){const before=g.favorite;g.favorite=!before;if(!write()){g.favorite=before;return}void saveCloudGreeting(g);renderDashboard()}}));$$('[data-edit]').forEach(b=>b.addEventListener('click',()=>{const g=greetings.find(x=>x.id===b.dataset.edit);if(!g)return;['occasion','experience','recipient','sender','headline','message','designTheme','occasionDate'].forEach((id,i)=>{const v=[g.occasion,g.experience,g.recipient,g.sender,g.headline,g.message,g.theme,g.date][i];$('#'+id).value=v||''});currentPhoto=g.photo||g.photoUrl||'';currentPhotoPath=g.photoPath||'';editingGreetingId=g.id;previousExperience=$('#experience').value;$('#saveGreetingBtn').textContent='Update greeting ✨';updateCharCount();updatePreview();go('create')}));$$('[data-delete]').forEach(b=>b.addEventListener('click',()=>{if(confirm('Delete this saved greeting?')){const previous=greetings;greetings=greetings.filter(x=>x.id!==b.dataset.delete);if(!write()){greetings=previous;return}void deleteCloudGreeting(previous.find(x=>x.id===b.dataset.delete)||b.dataset.delete);renderDashboard()}}));$$('[data-goto="create"]').forEach(b=>b.addEventListener('click',()=>{editingGreetingId=null;$('#saveGreetingBtn').textContent='Save my greeting ✨';go('create')}));renderDashboardExtras()}
    $('#dashboardSearch').addEventListener('input',renderDashboard);
    $('#savedFilter').addEventListener('change',renderDashboard);
    // Personal hub: local-first memory timeline, calendar reminders, profile preferences and recipient responses.
    function memoriesRead(){const value=read(memoriesKey,[]);return Array.isArray(value)?value.filter(x=>x&&typeof x.id==='string'):[]}
    function memoriesWrite(items){try{localStorage.setItem(memoriesKey,JSON.stringify(items));return true}catch{toast('Memory storage is full. Remove an older photo or use a smaller image.');return false}}
    function schedulesRead(){const value=read(schedulesKey,[]);return Array.isArray(value)?value.filter(x=>x&&typeof x.id==='string'):[]}
    function schedulesWrite(items){try{localStorage.setItem(schedulesKey,JSON.stringify(items));return true}catch{toast('Could not save this reminder in browser storage.');return false}}
    function profileStorageKey(){return `wishverse.profile.${currentUser?.id||'local'}`}
    function renderMemories(){
      const list=$('#memoryTimeline');if(!list)return;const items=memoriesRead().sort((a,b)=>(b.date||'').localeCompare(a.date||''));
      list.innerHTML=items.length?items.map(m=>`<article class="memory-card"><div class="memory-media">${safeImageDataUrl(m.photo)?`<img src="${escapeHTML(safeImageDataUrl(m.photo))}" alt="${escapeHTML(m.title)}" loading="lazy"/>`:'<div class="memory-placeholder" aria-hidden="true">✧</div>'}</div><div class="memory-card-body"><strong>${escapeHTML(m.title)}</strong><small>${escapeHTML(m.date||'Date not set')} · ${escapeHTML(m.album||'Personal')}</small><p>${escapeHTML(m.caption||'A moment worth keeping.')}</p><button class="btn" type="button" data-memory-delete="${escapeHTML(m.id)}">Remove memory</button></div></article>`).join(''):'<div class="hub-empty" style="grid-column:1/-1">Your timeline is waiting for its first memory. Add a photo, a date or a little story.</div>';
      $$('[data-memory-delete]').forEach(b=>b.addEventListener('click',()=>{const updated=memoriesRead().filter(x=>x.id!==b.dataset.memoryDelete);if(memoriesWrite(updated)){renderMemories();toast('Memory removed from this device.')}}));
    }
    function renderScheduleList(){
      const list=$('#scheduleList'),select=$('#scheduleGreetingSelect');if(!list||!select)return;
      const owned=greetings.filter(g=>g.ownerId===currentUser?.id);const previous=select.value;
      select.innerHTML=owned.length?'<option value="">Choose a saved greeting</option>'+owned.map(g=>`<option value="${escapeHTML(g.id)}">${escapeHTML(g.headline||g.occasion)}${g.recipient?' · '+escapeHTML(g.recipient):''}</option>`).join(''):'<option value="">Save a greeting first</option>';
      if(owned.some(g=>g.id===previous))select.value=previous;
      const items=schedulesRead().filter(x=>x.ownerId===currentUser?.id).sort((a,b)=>a.when.localeCompare(b.when));
      list.innerHTML=items.length?items.map(x=>`<div class="schedule-row"><div class="schedule-main"><strong>${escapeHTML(x.title)}</strong><small>${new Date(x.when).toLocaleString()} · ${escapeHTML(x.note||'Wish reminder')}</small><small>${x.notified?'Reminder shown on this device':'Reminder pending'}</small></div><div class="schedule-actions"><button class="btn" type="button" data-ics="${escapeHTML(x.id)}">Add to calendar</button><button class="btn" type="button" data-schedule-delete="${escapeHTML(x.id)}">Remove</button></div></div>`).join(''):'<div class="hub-empty">No reminders scheduled yet. Choose one of your saved greetings and add a date.</div>';
      $$('[data-schedule-delete]').forEach(b=>b.addEventListener('click',()=>{if(schedulesWrite(schedulesRead().filter(x=>x.id!==b.dataset.scheduleDelete))){renderScheduleList();toast('Reminder removed.')}}));
      $$('[data-ics]').forEach(b=>b.addEventListener('click',()=>downloadCalendarEvent(schedulesRead().find(x=>x.id===b.dataset.ics))));
    }
    function downloadCalendarEvent(item){
      if(!item)return;const start=new Date(item.when);if(!Number.isFinite(start.getTime())){toast('This reminder has an invalid date.');return}
      const end=new Date(start.getTime()+30*60000);const fmt=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z$/,'Z');
      const esc=v=>String(v||'').replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
      const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Celebriya//Personal Greeting Reminder//EN','CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:${item.id}@wishverse.local`,`DTSTAMP:${fmt(new Date())}`,`DTSTART:${fmt(start)}`,`DTEND:${fmt(end)}`,`SUMMARY:${esc(item.title)}`,`DESCRIPTION:${esc(item.note||'Remember to send this Celebriya greeting.')}`,'BEGIN:VALARM','TRIGGER:-PT30M','ACTION:DISPLAY','DESCRIPTION:Celebriya greeting reminder','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
      const url=URL.createObjectURL(new Blob([ics],{type:'text/calendar;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='celebriya-reminder.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Calendar reminder downloaded. Add it to your calendar app.');
    }
    function renderReceived(){
      const list=$('#receivedGreetingsList');if(!list)return;const items=read(receivedKey,[]).filter(x=>x&&typeof x.id==='string');
      list.innerHTML=items.length?items.map(x=>`<div class="received-row"><div class="received-main"><strong>${escapeHTML(x.headline||'A Celebriya surprise')}</strong><small>${escapeHTML(x.occasion||'Greeting')} · From ${escapeHTML(x.sender||'Someone')} · ${new Date(x.receivedAt).toLocaleDateString()}</small></div><div class="received-actions"><button class="btn" type="button" data-received-open="${escapeHTML(x.id)}">Open again</button></div></div>`).join(''):'<div class="hub-empty">When you open a shared Celebriya link on this device, it will appear here.</div>';
      $$('[data-received-open]').forEach(b=>b.addEventListener('click',()=>{const item=items.find(x=>x.id===b.dataset.receivedOpen);if(item)openReveal(item)}));
    }
    function rememberReceived(item){
      const entries=read(receivedKey,[]);const id=String(item.headline||'')+'|'+String(item.sender||'')+'|'+String(item.message||'').slice(0,120);if(entries.some(x=>x.fingerprint===id))return;
      entries.unshift({id:(crypto?.randomUUID?crypto.randomUUID():String(Date.now())),fingerprint:id,occasion:item.occasion||'Greeting',experience:item.experience||'gift',recipient:item.recipient||'',sender:item.sender||'',headline:item.headline||'A Celebriya surprise',message:item.message||'',theme:item.theme||'violet',date:item.date||'',receivedAt:new Date().toISOString()});
      safeSet(receivedKey,JSON.stringify(entries.slice(0,25)));renderReceived();
    }
    function renderProfile(){
      const saved=read(profileStorageKey(),{});const display=currentUser?.name||saved.name||'Celebriya member';
      $('#profileDisplayName').value=saved.name||currentUser?.name||'';$('#profileLanguage').value=saved.language||'en';$('#profileReminderMode').value=saved.reminderMode||'browser';$('#profileReduceMotion').checked=!!saved.reduceMotion;
      $('#profileSummaryName').textContent=display;$('#profileSummaryEmail').textContent=currentUser?.email||'Your personal creative space';$('#profileAvatar').textContent=(display.trim()[0]||'W').toUpperCase();
    }
    function renderDashboardExtras(){renderMemories();renderScheduleList();renderProfile();renderReceived()}
    $('#memoryPhotoInput').addEventListener('change',e=>{
      const file=e.target.files?.[0];
      if(!file){pendingMemoryPhoto='';return;}
      if(!/^image\/(jpeg|png|webp)$/.test(file.type)){toast('Choose a JPG, PNG or WebP photo.');e.target.value='';return;}
      if(file.size>6*1024*1024){toast('Choose a photo smaller than 6 MB.');e.target.value='';return;}
      const reader=new FileReader();
      reader.onerror=()=>toast('Could not read this photo.');
      reader.onload=()=>{
        const img=new Image();
        img.onerror=()=>toast('Could not open this photo.');
        img.onload=()=>{
          const scale=Math.min(1,900/Math.max(img.naturalWidth,img.naturalHeight));
          const c=document.createElement('canvas');
          c.width=Math.max(1,Math.round(img.naturalWidth*scale));
          c.height=Math.max(1,Math.round(img.naturalHeight*scale));
          const ctx=c.getContext('2d');
          if(!ctx){toast('Photo compression is unavailable.');return;}
          ctx.drawImage(img,0,0,c.width,c.height);
          pendingMemoryPhoto=c.toDataURL('image/jpeg',.5);
          if(pendingMemoryPhoto.length>180000)pendingMemoryPhoto=c.toDataURL('image/jpeg',.36);
          if(pendingMemoryPhoto.length>220000){pendingMemoryPhoto='';toast('This photo is too detailed. Please select a smaller image.');return;}
          toast('Photo optimized for your memory timeline.');
        };
        img.src=reader.result;
      };
      reader.readAsDataURL(file);
    });
    $('#memoryForm').addEventListener('submit',e=>{e.preventDefault();const title=$('#memoryTitleInput').value.trim();if(!title){$('#memoryTitleInput').focus();return}const memories=memoriesRead();if(memories.length>=10){toast('Your local timeline holds up to 10 memories. Remove one to add another.');return}const item={id:crypto?.randomUUID?crypto.randomUUID():String(Date.now()),title,date:$('#memoryDateInput').value||new Date().toISOString().slice(0,10),caption:$('#memoryCaptionInput').value.trim(),photo:pendingMemoryPhoto,album:'Personal',createdAt:new Date().toISOString()};memories.unshift(item);if(memoriesWrite(memories)){e.target.reset();pendingMemoryPhoto='';renderMemories();toast('Memory saved to this device.')}});
    $('#clearMemoryForm').addEventListener('click',()=>{ $('#memoryForm').reset();pendingMemoryPhoto='';});
    $('#scheduleForm').addEventListener('submit',e=>{e.preventDefault();const greeting=greetings.find(g=>g.id===$('#scheduleGreetingSelect').value&&g.ownerId===currentUser?.id);const when=new Date($('#scheduleDateTime').value);if(!greeting){toast('Choose one of your saved greetings first.');return}if(!Number.isFinite(when.getTime())||when.getTime()<=Date.now()){toast('Choose a future date and time.');return}const items=schedulesRead();items.push({id:crypto?.randomUUID?crypto.randomUUID():String(Date.now()),ownerId:currentUser.id,greetingId:greeting.id,title:greeting.headline||greeting.occasion,recipient:greeting.recipient||'',note:$('#scheduleNote').value.trim(),when:when.toISOString(),notified:false,createdAt:new Date().toISOString()});if(schedulesWrite(items)){e.target.reset();renderScheduleList();toast('Reminder scheduled on this device. Add it to your calendar for dependable delivery.')}});
    $('#enableNotifications').addEventListener('click',async()=>{if(!('Notification' in window)){toast('This browser does not support notifications. Use the calendar download instead.');return}try{const permission=await Notification.requestPermission();toast(permission==='granted'?'Browser notifications enabled while Celebriya is open.':'Notifications were not enabled. Calendar reminders are still available.')}catch{toast('Could not request notification permission.')}});
    function checkLocalSchedules(){if(!currentUser||!('Notification' in window)||Notification.permission!=='granted')return;const now=Date.now(),items=schedulesRead();let changed=false;items.forEach(item=>{if(item.ownerId===currentUser.id&&!item.notified&&Date.parse(item.when)<=now){try{new Notification('Celebriya reminder',{body:`It is time to send: ${item.title}`,icon:'./icons/celebriya-192.png'});item.notified=true;changed=true}catch{}}});if(changed){schedulesWrite(items);renderScheduleList()}}
    setInterval(checkLocalSchedules,30000);
    $('#profileForm').addEventListener('submit',async e=>{e.preventDefault();const name=$('#profileDisplayName').value.trim()||currentUser?.name||'Celebriya member';const prefs={name,language:$('#profileLanguage').value,reminderMode:$('#profileReminderMode').value,reduceMotion:$('#profileReduceMotion').checked};if(!safeSet(profileStorageKey(),JSON.stringify(prefs))){toast('Could not save your profile preferences.');return}if(currentUser){currentUser.name=name;safeSet(sessionKey,JSON.stringify(currentUser));renderAuthUI()}document.documentElement.classList.toggle('reduced-motion',prefs.reduceMotion);toast('Profile preferences saved on this device.');renderProfile()});
    $('#profileSignOut').addEventListener('click',()=>void signOut());

    $('#reactionPicks').addEventListener('click',e=>{const b=e.target.closest('[data-reaction]');if(!b)return;selectedReaction=b.dataset.reaction;$$('[data-reaction]').forEach(x=>x.classList.toggle('active',x===b));});
    function feedbackHash(item){const raw=[item?.headline,item?.sender,item?.recipient,item?.message].join('|');let h=2166136261;for(let i=0;i<raw.length;i++)h=Math.imul(h^raw.charCodeAt(i),16777619);return (h>>>0).toString(16)}
    function restoreFeedback(item){activeFeedbackHash=feedbackHash(item);const record=read(feedbackKey,{})[activeFeedbackHash]||{};selectedReaction=record.reaction||'';$('#recipientReply').value=record.reply||'';$$('[data-reaction]').forEach(b=>b.classList.toggle('active',b.dataset.reaction===selectedReaction));$('#recipientFeedbackStatus').textContent=record.savedAt?'Your response is saved on this device.':''}
    $('#saveRecipientFeedback').addEventListener('click',()=>{if(!activeFeedbackHash){toast('Open a greeting before saving a reaction.');return}const all=read(feedbackKey,{});all[activeFeedbackHash]={reaction:selectedReaction,reply:$('#recipientReply').value.trim(),savedAt:new Date().toISOString()};if(safeSet(feedbackKey,JSON.stringify(all))){$('#recipientFeedbackStatus').textContent='Your response is saved on this device. The sender will not see it unless a shared feedback service is connected.';toast('Your reaction was saved locally.')}});

    const fontStyles={atelier:{ui:'DM Sans',display:'Bricolage Grotesque'},editorial:{ui:'DM Sans',display:'Playfair Display'},soft:{ui:'DM Sans',display:'Cormorant Garamond'},geometric:{ui:'Space Grotesk',display:'Space Grotesk'},bold:{ui:'Outfit',display:'Bricolage Grotesque'}};
    function applyFontStyle(key,{persist=true}={}){const style=fontStyles[key]||fontStyles.atelier;document.documentElement.style.setProperty('--font-ui',`'${style.ui}',system-ui,sans-serif`);document.documentElement.style.setProperty('--font-display',`'${style.display}',system-ui,sans-serif`);document.documentElement.style.setProperty('--theme-font',`'${style.display}',system-ui,sans-serif`);$('#adminFontStyle').value=fontStyles[key]?key:'atelier';if(persist)saveSettings({fontStyle:key});}
    function applyBrandDetails({persist=true,announce=true}={}){const name=$('#adminSiteName').value.trim().slice(0,32)||'Celebriya';const tagline=$('#adminTagline').value.trim().slice(0,64)||'Turn moments into magic';$('#siteBrandName').innerHTML=escapeHTML(name).replace(/(riya)$/i,'<em>$1</em>');$('#siteTagline').innerHTML='<i></i> '+escapeHTML(tagline);document.title=`${name} — Turn Moments into Magic`;const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=`${name} — ${tagline}. Create beautiful, personal and magical digital greetings.`;if(persist)saveSettings({siteName:name,tagline});if(announce)toast('Brand details updated');}
    $('#applyBranding').addEventListener('click',()=>applyBrandDetails());$('#applyFontStyle').addEventListener('click',()=>{applyFontStyle($('#adminFontStyle').value);toast('Typography style updated')});

    const themePresets={
      violet:{name:'Midnight Iris',colors:{background:'#0a0d1b',surface:'#131a30',surfaceAlt:'#1d2742',text:'#f7f6ff',muted:'#aab5cf',accent:'#ad91ff',accent2:'#69d9e8',border:'#bfc9ff24'},style:{radius:26,cardStyle:'glass',font:'Bricolage Grotesque',motion:'balanced',background:'aurora'}},
      rose:{name:'Rose Dreams',colors:{background:'#170b18',surface:'#271527',surfaceAlt:'#38203a',text:'#fff4fb',muted:'#d1aec7',accent:'#f08cba',accent2:'#b6a0ff',border:'#ffd9ee28'},style:{radius:26,cardStyle:'glass',font:'Manrope',motion:'balanced',background:'rose'}},
      gold:{name:'Golden Glow',colors:{background:'#15100c',surface:'#261d16',surfaceAlt:'#38291c',text:'#fff7e9',muted:'#c9b99c',accent:'#e7bd70',accent2:'#d69c9c',border:'#ffe4b52b'},style:{radius:20,cardStyle:'solid',font:'Georgia',motion:'calm',background:'sunset'}},
      ocean:{name:'Ocean Lights',colors:{background:'#07131d',surface:'#102432',surfaceAlt:'#173548',text:'#effbff',muted:'#a8c6d3',accent:'#5ed5e8',accent2:'#7f9cff',border:'#b5efff25'},style:{radius:24,cardStyle:'glass',font:'Manrope',motion:'balanced',background:'ocean'}},
      emerald:{name:'Emerald Luxe',colors:{background:'#071510',surface:'#10251b',surfaceAlt:'#193628',text:'#f1fff6',muted:'#a8c8b4',accent:'#69d9a0',accent2:'#d9c477',border:'#c8ffe022'},style:{radius:22,cardStyle:'solid',font:'Manrope',motion:'balanced',background:'emerald'}},
      cyber:{name:'Cyber Neon',colors:{background:'#080916',surface:'#14172b',surfaceAlt:'#20213d',text:'#f5f7ff',muted:'#a8b0d4',accent:'#a4ff4f',accent2:'#43d9ff',border:'#a4ff4f2b'},style:{radius:16,cardStyle:'solid',font:'DM Sans',motion:'energetic',background:'midnight'}}
    };
    const codePresets={
      aurora:{name:'Aurora Dream',colors:{background:'#070b1d',surface:'#111a31',surfaceAlt:'#182541',text:'#f4f7ff',muted:'#a9b8d0',accent:'#9b87ff',accent2:'#54d9e8',border:'#ffffff24'},style:{radius:24,cardStyle:'glass',font:'Manrope',motion:'energetic',background:'aurora'}},
      obsidian:{name:'Obsidian Gold',colors:{background:'#100e0b',surface:'#211b14',surfaceAlt:'#30261a',text:'#fff8e9',muted:'#c6b899',accent:'#e4b85f',accent2:'#f2dfad',border:'#f5dca52b'},style:{radius:18,cardStyle:'solid',font:'Georgia',motion:'calm',background:'sunset'}},
      sakura:{name:'Sakura Glow',colors:{background:'#1a0d1b',surface:'#2c1830',surfaceAlt:'#402346',text:'#fff4fc',muted:'#d7b5ce',accent:'#ff8ec7',accent2:'#c4a2ff',border:'#ffd8f12b'},style:{radius:28,cardStyle:'glass',font:'Manrope',motion:'balanced',background:'rose'}},
      emerald:{...themePresets.emerald},cyber:{...themePresets.cyber},ocean:{...themePresets.ocean}
    };
    Object.assign(codePresets,{
      starlight:{name:'Starlight Dream',colors:{background:'#080b20',surface:'#141936',surfaceAlt:'#20284b',text:'#f6f7ff',muted:'#b3bddb',accent:'#b69cff',accent2:'#67dfff',border:'#b7c9ff2c'},style:{radius:26,cardStyle:'glass',font:'Space Grotesk',motion:'energetic',background:'aurora'}},
      nebula:{name:'Nebula Prism',colors:{background:'#100923',surface:'#21163a',surfaceAlt:'#34204d',text:'#fff5ff',muted:'#c6acd7',accent:'#d18cff',accent2:'#65e3d0',border:'#efc4ff30'},style:{radius:28,cardStyle:'glass',font:'Bricolage Grotesque',motion:'energetic',background:'rose'}},
      crimson:{name:'Crimson Velvet',colors:{background:'#17090f',surface:'#2b121d',surfaceAlt:'#411a2b',text:'#fff5f7',muted:'#d8b7c2',accent:'#ff718e',accent2:'#e6a66d',border:'#ff9cac32'},style:{radius:18,cardStyle:'solid',font:'Playfair Display',motion:'balanced',background:'sunset'}},
      pearl:{name:'Pearl Radiance',colors:{background:'#11131c',surface:'#202331',surfaceAlt:'#30364a',text:'#fffdf6',muted:'#c8c7d0',accent:'#e8d7b5',accent2:'#a8dce5',border:'#fff0d333'},style:{radius:24,cardStyle:'soft',font:'Cormorant Garamond',motion:'calm',background:'ocean'}},
      lavender:{name:'Lavender Haze',colors:{background:'#100d20',surface:'#211b38',surfaceAlt:'#30284c',text:'#faf6ff',muted:'#c3b5d9',accent:'#b7a1ff',accent2:'#f09dcb',border:'#e5d8ff2c'},style:{radius:30,cardStyle:'glass',font:'Outfit',motion:'balanced',background:'rose'}},
      mint:{name:'Mint Reverie',colors:{background:'#071a18',surface:'#102c28',surfaceAlt:'#1a4038',text:'#f0fff9',muted:'#a9cec0',accent:'#79e0bb',accent2:'#87d9ee',border:'#a8ffe22c'},style:{radius:22,cardStyle:'soft',font:'DM Sans',motion:'calm',background:'emerald'}},
      twilight:{name:'Twilight Bloom',colors:{background:'#0d1022',surface:'#1a2040',surfaceAlt:'#252d50',text:'#f5f5ff',muted:'#b1b9dc',accent:'#8d9dff',accent2:'#e39bd9',border:'#c1caff2a'},style:{radius:24,cardStyle:'glass',font:'Space Grotesk',motion:'balanced',background:'midnight'}},
      solar:{name:'Solar Flare',colors:{background:'#1a1009',surface:'#302014',surfaceAlt:'#49301c',text:'#fff7e9',muted:'#d8bd9b',accent:'#ffb84c',accent2:'#ff7c68',border:'#ffd59b35'},style:{radius:22,cardStyle:'glass',font:'Outfit',motion:'energetic',background:'sunset'}},
      arctic:{name:'Arctic Glass',colors:{background:'#071522',surface:'#112a3b',surfaceAlt:'#1c3b52',text:'#f2fbff',muted:'#a9c8d7',accent:'#73d9ef',accent2:'#b5a7ff',border:'#b8efff33'},style:{radius:28,cardStyle:'glass',font:'Space Grotesk',motion:'calm',background:'ocean'}},
      cobalt:{name:'Cobalt Night',colors:{background:'#080f27',surface:'#111d3c',surfaceAlt:'#1b2c54',text:'#f2f6ff',muted:'#aebee2',accent:'#6497ff',accent2:'#63d5eb',border:'#9dbaff32'},style:{radius:20,cardStyle:'solid',font:'DM Sans',motion:'balanced',background:'midnight'}},
      candy:{name:'Candy Nebula',colors:{background:'#1a0d27',surface:'#2c1740',surfaceAlt:'#432058',text:'#fff4ff',muted:'#d2b7db',accent:'#ff8cd5',accent2:'#a58cff',border:'#ffc6f633'},style:{radius:30,cardStyle:'glass',font:'Bricolage Grotesque',motion:'energetic',background:'rose'}},
      roseGold:{name:'Rose Gold',colors:{background:'#1a1017',surface:'#2b1b27',surfaceAlt:'#41283a',text:'#fff6fb',muted:'#d9bacb',accent:'#e7a5bd',accent2:'#d9b77e',border:'#f5cad52e'},style:{radius:26,cardStyle:'glass',font:'Playfair Display',motion:'balanced',background:'rose'}},
      noir:{name:'Midnight Noir',colors:{background:'#08090e',surface:'#151923',surfaceAlt:'#222936',text:'#f5f7fb',muted:'#aeb7c4',accent:'#a5b6d3',accent2:'#7e8ca4',border:'#d6e0f01e'},style:{radius:16,cardStyle:'solid',font:'Space Grotesk',motion:'calm',background:'midnight'}},
      tropical:{name:'Tropical Bloom',colors:{background:'#071a19',surface:'#102c2a',surfaceAlt:'#19423e',text:'#f0fff8',muted:'#a9d3c3',accent:'#55d9b2',accent2:'#f1c36c',border:'#a4ffe22e'},style:{radius:28,cardStyle:'glass',font:'Outfit',motion:'energetic',background:'emerald'}},
      glacier:{name:'Glacier Glow',colors:{background:'#071725',surface:'#102b40',surfaceAlt:'#1a405a',text:'#f2fbff',muted:'#aac8d8',accent:'#7ed8ef',accent2:'#b7c3ff',border:'#bceeff32'},style:{radius:30,cardStyle:'glass',font:'DM Sans',motion:'calm',background:'ocean'}},
      monochrome:{name:'Monochrome Luxe',colors:{background:'#101114',surface:'#1d2025',surfaceAlt:'#2a2e35',text:'#f7f7f7',muted:'#b9bdc4',accent:'#e0e3e8',accent2:'#929aa6',border:'#ffffff22'},style:{radius:14,cardStyle:'solid',font:'Bricolage Grotesque',motion:'balanced',background:'midnight'}}
    });
    // Keep every curated code theme selectable in both the site theme menu and reward-code generator.
    Object.entries(codePresets).forEach(([id,config])=>{
      if(!themePresets[id])themePresets[id]=config;
      [['#adminTheme',id,config.name],['#themePreset',id,config.name],...(freeThemeIds.has(id)?[]:[['#adminRedeemTheme',id,config.name]])].forEach(([selector,value,label])=>{
        const select=$(selector);if(select&&!Array.from(select.options).some(option=>option.value===value)){
          const option=document.createElement('option');option.value=value;option.textContent=label;
          const custom=selector==='#adminTheme'?select.querySelector('option[value="custom"]'):null;
          if(custom)select.insertBefore(option,custom);else select.append(option);
        }
      });
    });
    const allowedFonts=['Manrope','DM Sans','Georgia','Arial','Space Grotesk','Playfair Display','Cormorant Garamond','Outfit','Bricolage Grotesque'];
    const validHex=v=>typeof v==='string'&&/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(v);
    function normalizeTheme(raw){
      if(!raw||typeof raw!=='object'||Array.isArray(raw))throw new Error('Theme code must be a JSON object.');
      const c=raw.colors||{},st=raw.style||{};
      const base=themePresets.violet;
      const colors={};
      for(const k of ['background','surface','surfaceAlt','text','muted','accent','accent2','border']){
        const value=c[k]??base.colors[k];if(!validHex(value))throw new Error(`Invalid color for "${k}". Use a hex color such as #8B5CF6.`);colors[k]=value;
      }
      const radius=st.radius??24;if(!Number.isInteger(radius)||radius<12||radius>32)throw new Error('style.radius must be a whole number from 12 to 32.');
      const cardStyle=st.cardStyle??'glass';if(!['glass','solid','soft'].includes(cardStyle))throw new Error('style.cardStyle must be glass, solid or soft.');
      const font=st.font??'Manrope';if(!allowedFonts.includes(font))throw new Error('Choose a supported display font such as Space Grotesk, Playfair Display, Outfit or Georgia.');
      const motion=st.motion??'balanced';if(!['calm','balanced','energetic'].includes(motion))throw new Error('style.motion must be calm, balanced or energetic.');
      const background=st.background??'aurora';if(!['aurora','midnight','sunset','ocean','rose','emerald'].includes(background))throw new Error('style.background must be aurora, midnight, sunset, ocean, rose or emerald.');
      const name=typeof raw.name==='string'&&raw.name.trim()?raw.name.trim().slice(0,48):'Custom Celebriya Theme';
      return {name,colors,style:{radius,cardStyle,font,motion,background}};
    }
    function themeStatus(message,type=''){const el=$('#themeCodeStatus');el.textContent=message;el.className='theme-code-status'+(type?' '+type:'')}
    function saveSettings(patch){const current=read(settingsKey,{});Object.assign(current,patch);try{localStorage.setItem(settingsKey,JSON.stringify(current));if(hasCloudAdmin())void upsertCloudSettings(current);}catch{toast('Could not save settings in this browser.')}}
    function themeToCSS(theme){
      const c=theme.colors,s=theme.style,root=document.documentElement;
      root.style.setProperty('--theme-bg',c.background);root.style.setProperty('--theme-surface',c.surface);root.style.setProperty('--theme-surface-alt',c.surfaceAlt);root.style.setProperty('--theme-text',c.text);root.style.setProperty('--theme-muted',c.muted);root.style.setProperty('--theme-border',c.border);root.style.setProperty('--theme-accent',c.accent);root.style.setProperty('--theme-accent2',c.accent2);root.style.setProperty('--theme-radius',s.radius+'px');root.style.setProperty('--theme-font',s.font==='Georgia'?'Georgia,serif':s.font==='Arial'?'Arial,sans-serif':`'${s.font}',system-ui,sans-serif`);
      root.style.setProperty('--bg',c.background);root.style.setProperty('--panel',c.surface);root.style.setProperty('--panel2',c.surfaceAlt);root.style.setProperty('--text',c.text);root.style.setProperty('--muted',c.muted);root.style.setProperty('--line',c.border);root.style.setProperty('--accent',c.accent);root.style.setProperty('--accent2',c.accent2);
      document.body.dataset.cardStyle=s.cardStyle;document.body.dataset.motion=s.motion;document.body.dataset.background=s.background;
    }
    function applyThemeConfig(raw,{persist=true,markCustom=false}={}){
      const theme=normalizeTheme(raw);themeToCSS(theme);
      const matched=Object.keys(themePresets).find(k=>JSON.stringify(normalizeTheme(themePresets[k]))===JSON.stringify(theme));
      $('#adminTheme').value=markCustom?'custom':(matched||'custom');
      if(persist)saveSettings({activeTheme:theme,theme:matched||'custom'});
      return theme;
    }
    function setThemeCode(theme){$('#themeCodeInput').value=JSON.stringify(theme,null,2);}
    $('#adminTheme').addEventListener('change',e=>{const selected=themePresets[e.target.value];if(selected){const theme=applyThemeConfig(selected);themeStatus(`${theme.name} is now active.`,'success');toast('Complete website theme updated')}});
    $('#loadThemePreset').addEventListener('click',()=>{const p=codePresets[$('#themePreset').value]||codePresets.aurora;setThemeCode(p);themeStatus(`${p.name} preset loaded. Review the code, then apply it.`,'success')});
    $('#applyThemeCode').addEventListener('click',()=>{try{const parsed=JSON.parse($('#themeCodeInput').value);const theme=applyThemeConfig(parsed,{markCustom:true});themeStatus(`Applied “${theme.name}” across the website. ${hasCloudAdmin()?'Global settings sync is enabled.':'The theme is saved in this browser.'}`,'success');toast('Your complete theme is live')}catch(err){themeStatus(err instanceof SyntaxError?'Invalid JSON. Check commas, quotes and braces.':err.message,'error');toast('Theme code needs a correction')}});
    $('#exportThemeCode').addEventListener('click',()=>{const active=read(settingsKey,{}).activeTheme||themePresets.violet;const blob=new Blob([JSON.stringify(active,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='celebriya-theme.json';a.click();URL.revokeObjectURL(url);themeStatus('Current theme exported as celebriya-theme.json.','success')});
    $('#resetCustomTheme').addEventListener('click',()=>{const theme=applyThemeConfig(themePresets.violet);setThemeCode(codePresets.aurora);themeStatus('Restored Midnight Violet. You can load or paste another theme at any time.','success');toast('Theme reset')});
    async function saveThemeToVault(){
      const name=$('#saveThemeName').value.trim();
      if(!hasCloudAdmin()||!await refreshCloudRole()){themeStatus('Only an approved administrator can publish shared Theme Vault items.','error');return;}
      if(!name){themeStatus('Enter a name for this special theme first.','error');$('#saveThemeName').focus();return;}
      let config;try{config=normalizeTheme(JSON.parse($('#themeCodeInput').value));}catch(err){themeStatus(err.message||'The theme JSON is invalid.','error');return;}
      const id=name.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);
      if(!id){themeStatus('Use a theme name containing letters or numbers.','error');return;}
      const button=$('#saveThemeToVault');button.disabled=true;button.textContent='Publishing theme…';
      try{
        const {error}=await cloudClient.from('theme_catalog').insert({id,name,description:'An administrator-published special Celebriya theme.',config,is_special:true,is_active:true});
        if(error)throw error;
        await loadCloudThemeCatalog();$('#adminRedeemTheme').value=id;$('#themePreset').value=id;
        themeStatus(`“${name}” is now in the online Theme Vault. Generate a reward code below to share it.`, 'success');toast('Special theme published to Theme Vault');
      }catch(err){themeStatus(err.message||'Could not publish this theme. Check the Theme Vault table permissions.','error');}
      finally{button.disabled=false;button.textContent='Save as special theme in Theme Vault ✦';}
    }
    $('#saveThemeToVault').addEventListener('click',()=>void saveThemeToVault());
    $('#particlesToggle').addEventListener('change',e=>{saveSettings({particles:e.target.checked});document.body.classList.toggle('stars-off',!e.target.checked);if(window.wishverseParticles)window.wishverseParticles.setEnabled(e.target.checked)});
    $('#motionToggle').addEventListener('change',e=>{document.documentElement.classList.toggle('reduced-motion',e.target.checked);const current=read(settingsKey,{}).activeTheme||themePresets.violet;const updated={...current,style:{...current.style,motion:e.target.checked?'calm':'balanced'}};applyThemeConfig(updated);saveSettings({reduced:e.target.checked});});
    $('#applyHeadline').addEventListener('click',()=>{const v=$('#adminHeadline').value.trim();if(!v)return;$('#page-home h1').innerHTML=escapeHTML(v).replace(/magic\.?$/i,'<span class="gradient-text">magic.</span>');saveSettings({headline:v});toast('Welcome headline updated')});
    $('#resetSettings').addEventListener('click',()=>{if(confirm('Reset all appearance settings to the original theme?')){localStorage.removeItem(settingsKey);location.reload()}});
    function restoreSettings(){
      const s=read(settingsKey,{});$('#adminSiteName').value=(!s.siteName||s.siteName==='WishVerse')?'Celebriya':s.siteName;$('#adminTagline').value=s.tagline||'Turn moments into magic';applyBrandDetails({persist:false,announce:false});applyFontStyle(s.fontStyle||'atelier',{persist:false});let theme=s.activeTheme||themePresets[s.theme]||themePresets.violet;
      try{theme=applyThemeConfig(theme,{persist:false,markCustom:s.theme==='custom'})}catch{theme=applyThemeConfig(themePresets.violet,{persist:false})}
      if(s.particles===false){$('#particlesToggle').checked=false;document.body.classList.add('stars-off')}
      const calmMotion=!!s.reduced||theme.style.motion==='calm';$('#motionToggle').checked=calmMotion;document.documentElement.classList.toggle('reduced-motion',!!s.reduced);
      if(s.headline){$('#adminHeadline').value=s.headline;$('#page-home h1').innerHTML=escapeHTML(s.headline).replace(/magic\.?$/i,'<span class="gradient-text">magic.</span>')}
      setThemeCode(codePresets.aurora);
      if(s.activeTheme){setThemeCode(s.activeTheme);themeStatus(`Loaded saved theme: ${s.activeTheme.name}.`,'success')}
      applyFontStyle(s.fontStyle||'atelier',{persist:false});
    }

    // Progressive Web App installation: native prompt where supported, clear instructions elsewhere.
    let deferredInstallPrompt=null;
    const installIsApple=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    function installCelebriya(){
      if(window.matchMedia('(display-mode: standalone)').matches||navigator.standalone){toast('Celebriya is already installed on this device.');return;}
      if(!window.isSecureContext||!('serviceWorker' in navigator)){toast('To install Celebriya, first host it on a public HTTPS website.');return;}
      if(deferredInstallPrompt){
        const promptEvent=deferredInstallPrompt;deferredInstallPrompt=null;
        promptEvent.prompt();
        promptEvent.userChoice.then(choice=>toast(choice.outcome==='accepted'?'Celebriya installation started.':'Installation was cancelled.')).catch(()=>toast('Use your browser menu to install Celebriya.'));
        return;
      }
      if(installIsApple){toast('On iPhone or iPad: open Share, then choose “Add to Home Screen”.');return;}
      toast('Open your browser menu and choose “Install Celebriya” or “Add to Home screen”.');
    }
    ['#installBtn','#installFromMenu'].forEach(sel=>{const el=$(sel);if(el)el.addEventListener('click',installCelebriya)});
    window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();deferredInstallPrompt=event;});
    window.addEventListener('appinstalled',()=>{deferredInstallPrompt=null;toast('Celebriya has been installed. Enjoy!');});

    function initParticles(){
      const canvas=$('#particleCanvas'),ctx=canvas.getContext('2d');if(!ctx)return;let w=0,h=0,dpr=1,particles=[],enabled=read(settingsKey,{}).particles!==false,raf=0;
      const reduce=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('reduced-motion');
      function resize(){w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const count=Math.min(76,Math.max(28,Math.floor(w*h/19000)));particles=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.35,a:Math.random()*.48+.12,v:Math.random()*.22+.06,p:Math.random()*Math.PI*2,drift:(Math.random()-.5)*.18}))}
      function frame(t){ctx.clearRect(0,0,w,h);if(enabled&&!reduce()){const accent=getComputedStyle(document.documentElement).getPropertyValue('--theme-accent').trim()||'#a78bfa';particles.forEach(p=>{p.y-=p.v;p.x+=p.drift+Math.sin(t*.0005+p.p)*.12;if(p.y<-8){p.y=h+8;p.x=Math.random()*w}if(p.x<-8)p.x=w+8;if(p.x>w+8)p.x=-8;const pulse=.55+.45*Math.sin(t*.0012+p.p);ctx.beginPath();ctx.arc(p.x,p.y,p.r*(.85+pulse*.3),0,Math.PI*2);ctx.fillStyle=accent;ctx.globalAlpha=p.a*pulse;ctx.shadowBlur=9;ctx.shadowColor=accent;ctx.fill()});ctx.globalAlpha=1;ctx.shadowBlur=0}raf=requestAnimationFrame(frame)}
      resize();window.addEventListener('resize',resize,{passive:true});cancelAnimationFrame(raf);raf=requestAnimationFrame(frame);window.wishverseParticles={setEnabled(v){enabled=!!v;if(!enabled)ctx.clearRect(0,0,w,h)}};
    }
    async function loadDeepLink(){
      if(!location.hash)return;
      const params=new URLSearchParams(location.hash.slice(1));
      const sharedToken=params.get('surprise');
      if(sharedToken){
        if(!/^[a-f0-9]{36}$/i.test(sharedToken)){toast('This surprise link is not valid.');return;}
        if(!backendMode||!cloudClient)return;
        try{const {data,error}=await cloudClient.rpc('get_shared_greeting',{p_token:sharedToken});const row=Array.isArray(data)?data[0]:data;if(error||!row?.payload)throw new Error('This surprise may have expired or been disabled.');const payload=row.payload;if(!payload||typeof payload.message!=='string'||payload.message.length>700)throw new Error('The shared surprise data is invalid.');rememberReceived(payload);openReveal(payload);}
        catch(err){toast(err.message||'This surprise link could not be opened.');}
        return;
      }
      const token=params.get('wish');
      if(token){
        try{
          if(token.length>9000)throw new Error('This greeting link is too large.');
          const data=JSON.parse(decodeBase64Url(token));
          if(!data||![1,2,3].includes(data.v)||typeof data.message!=='string'||data.message.length>700||typeof data.headline!=='string')throw new Error('Invalid greeting payload');
          const payload={occasion:data.occasion||'Greeting',experience:data.experience||'gift',recipient:data.recipient||'',sender:data.sender||'',headline:data.headline,message:data.message,theme:data.theme||'violet',date:data.date||''};
          rememberReceived(payload);openReveal(payload);
        }catch{toast('This shared greeting link is invalid or incomplete.');}
        return;
      }
      const legacy=params.get('greeting');
      if(legacy){const g=greetings.find(x=>x.id===legacy);if(g)openReveal(g);else toast('This is an older browser-only link. Create a new share link to send a greeting across devices.');}
    }
    renderCategories();renderHome();restoreSettings();renderAuthUI();initParticles();updateCharCount();updatePreview();renderDashboard();renderThemeVault();loadDeepLink();window.addEventListener('hashchange',loadDeepLink);backendReady=initCloudBackend().then(ok=>{if($('#authModal').classList.contains('show'))setAuthMode(authMode);renderAuthUI();return ok;});
    if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
  
    // Trust, support and review centre. Local preview stores submissions on this device only.
    const trustModal=$('#trustModal'),trustBody=$('#trustBody'),trustTitle=$('#trustTitle');
    const trustReviewKey='wishverse.publicReviews.v1',trustSupportKey='wishverse.supportRequests.v1';let trustRating=5;
    function trustOpen(kind){
      const policies={
        security:`<div class="trust-policy"><p><b>Celebriya Security Policy · Draft for launch review.</b> Security contact: [publish a monitored security email or verified reporting channel before launch]. Do not send passwords, API keys, bank credentials, PINs, personal documents or live exploit payloads in a report.</p><h3>How Celebriya protects the service</h3><p>The production design uses HTTPS, secure authentication, server-side authorization, least-privilege database grants, Row Level Security, protected server functions, input validation, secure headers, private media storage, dependency updates and limited security logs. The public Supabase publishable key may appear in browser code; service-role keys, database passwords and private AI credentials must remain server-side.</p><h3>Responsible disclosure</h3><p>Report the affected page or feature, approximate time, your browser/device and a concise description. Test only accounts and data you own. Do not access, change, download or disclose another person's data; do not disrupt service, run destructive scans, send spam or publicly disclose an unresolved issue. The operator should acknowledge and investigate valid reports and coordinate a safe fix before public disclosure.</p><h3>Incident response</h3><p>The operator should assess reports, contain affected systems, preserve relevant logs, rotate exposed secrets, notify affected people and authorities where required, and document remediation. Applicable CERT-In directions and statutory reporting duties must be assessed by the responsible operator. Do not claim a response time or 24/7 security team until one is actually staffed.</p><h3>Current limitations</h3><p>This package has local code checks only. Production hosting, Supabase RLS, backups, restore procedures, monitoring, penetration tests and incident contacts remain to be configured and independently verified. No website can be guaranteed completely secure.</p></div>`,
        acceptable:`<div class="trust-policy"><p><b>Acceptable Use Policy · Applies to all visitors, accounts, greetings, uploads, links and feedback.</b></p><h3>Allowed use</h3><p>Use Celebriya for lawful personal greetings, celebrations, creative messages, feedback and respectful sharing.</p><h3>Not allowed</h3><ul><li>Harassment, threats, hate, stalking, coercion, impersonation or targeted abuse.</li><li>Fraud, phishing, scams, unsolicited bulk messages, malicious links or malware.</li><li>Sharing private information, photos or recordings without permission.</li><li>Copyright, trademark or other rights violations.</li><li>Attempting to access another account, access another account, probe admin functions without permission, scrape the service or disrupt availability.</li><li>Uploading illegal, exploitative or otherwise prohibited content.</li></ul><h3>Reporting and enforcement</h3><p>Use the Help Centre to report harmful content or abuse. The operator may limit sharing, remove content, suspend accounts or preserve relevant evidence when justified by safety, legal or security needs. Apply documented review and appeal processes before launch.</p></div>`,
        cookies:`<div class="trust-policy"><p><b>Cookies, local storage and device data · Draft notice.</b></p><h3>What the current app stores</h3><p>Celebriya uses browser storage for settings, local preview accounts, draft greetings, recent history and preview feedback. A production cloud setup may use authentication cookies or browser session storage, database records and a service-worker cache. These technologies support sign-in, saving, remembering preferences, performance and offline loading.</p><h3>Choice and control</h3><p>You can clear browser site data through your browser settings. Clearing it may remove local drafts and preview records. A production consent mechanism must be added before any non-essential analytics or advertising cookies are used. Do not add tracking pixels or behavioural advertising without a transparent notice and appropriate consent.</p><h3>Retention</h3><p>Publish actual storage durations, cache behaviour and deletion/backup schedules before launch. This page is a draft and does not claim that all browser or server data is automatically deleted when a tab closes.</p></div>`,
        privacy:`<div class="trust-policy"><p><b>Draft notice · Review before publication.</b> Operator: [insert legal name, postal address and privacy contact email]. Operator identity, processors and retention periods must be completed before launch.</p><h3>What may be processed</h3><p>Account email and display name; greetings and recipient names you choose to enter; images you upload; theme preferences; support or review messages; and limited security/diagnostic records needed to run and protect the service. Do not place passwords, financial details, government identifiers or sensitive personal information in greetings or share links.</p><h3>Why information is used</h3><p>To authenticate accounts, save and share greetings, provide requested features, prevent abuse, respond to support requests, protect the service and meet legal obligations. Optional analytics or marketing must be separately explained and enabled only with an appropriate lawful basis/consent.</p><h3>Sharing and service providers</h3><p>Celebriya may use hosting, database, email, AI only when configured. Name the actual providers and their purposes before launch. No payments or payment data are collected in this free-preview release. A person holding a share link may view the greeting and media included in that link. Links are not private merely because they are difficult to guess.</p><h3>Choices and requests</h3><p>Publish a working method to access, correct, export, withdraw consent where applicable, raise grievances and request deletion. Set clear retention periods and explain legal exceptions. The current preview support form stores requests only in that browser; it does not transmit a request to the operator or delete a cloud account.</p><h3>Children</h3><p>Set an age-appropriate eligibility and consent process before collecting children's personal data. Do not use behavioural monitoring or targeted advertising directed at children. Where applicable, obtain verifiable parent/guardian consent and apply the statutory child-data safeguards.</p><h3>India privacy framework</h3><p>Review the Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025, including their staged commencement dates. Some provisions have commenced; many core processing and rights provisions are scheduled later. Also review the IT Act and applicable rules, CERT-In directions and consumer rules where the service model brings them into scope. This draft is not a compliance certification or legal advice.</p></div>`,
        terms:`<div class="trust-policy"><p><b>Draft terms · Operator: [insert legal name, address and grievance email] before publication.</b></p><h3>Free preview</h3><p>All features currently presented in this preview, including all 24 reveal experiences, are offered free of charge. There is no checkout, subscription, payment collection or paid plan in this release. Do not transfer money to anyone claiming to sell access. Any future paid offering would require a separate notice and updated terms before it launches.</p><h3>Using Celebriya</h3><p>Use the service lawfully and respectfully. You are responsible for content you create, upload and share, and for having permission to use any photos, names, music, fonts or other material. Do not upload content involving another person unless you have the necessary rights and permissions.</p><h3>Prohibited use</h3><ul><li>No harassment, threats, hate, impersonation, unlawful or deceptive content.</li><li>No spam, scams, malware, scraping, attempts to bypass security or disrupt the service.</li><li>No uploading content that violates privacy, copyright, trademark or other rights.</li><li>No attempts to access another user's account or administrator settings.</li></ul><h3>Accounts and security</h3><p>Keep credentials private and report suspected unauthorized access. The operator may restrict content or accounts for safety, legal or security reasons, subject to applicable law and fair process.</p><h3>Availability and responsibility</h3><p>Features may change or be temporarily unavailable. Preview/local features are not guaranteed to synchronize. Nothing in these terms removes consumer rights or liability that cannot lawfully be excluded.</p><h3>Grievances and disputes</h3><p>Insert the operator's legal name, business address, support email and grievance contact. Set a clear complaint-handling process and applicable jurisdiction only after legal review.</p></div>`,
        community:`<div class="trust-policy"><p><b>Community guidelines · Applies to greetings, uploads, reviews and shared links.</b></p><h3>Be respectful</h3><p>Do not use Celebriya to bully, threaten, shame, stalk, impersonate or target anyone. Do not share private contact details or intimate material.</p><h3>Consent and privacy</h3><p>Only share photos, recordings and personal details when you have permission. Respect requests to remove content and do not expose another person's private information.</p><h3>Copyright and safety</h3><p>Use original or properly licensed material. Do not upload malware, deceptive links, unlawful content or content that infringes another person's rights. Use the Help Centre to report concerns.</p><h3>Review and action</h3><p>The operator should provide a working report channel, review reports, preserve necessary records lawfully and take proportionate action. Do not claim continuous staffed moderation unless it exists.</p></div>`,
        copyright:`<div class="trust-policy"><p><b>Copyright and user-content policy · Complete the designated contact before launch.</b></p><h3>Ownership</h3><p>Users retain rights they hold in content they upload. By submitting content, users grant only the limited licence necessary to host, display, process and share that content as requested by the user, subject to the final published terms.</p><h3>Permission and licensed assets</h3><p>Do not upload images, videos, music, fonts, logos or templates unless you own them or have permission/licence. Keep records of licences for all website assets and AI-provider terms for generated material.</p><h3>Report infringement</h3><p>Provide a monitored copyright complaint contact and require the reporter to identify the work, allegedly infringing material, location/link, basis of ownership or authority, contact details and a good-faith statement. Review valid notices promptly and provide a fair counter-notice process where required by law.</p><h3>Operator action</h3><p>Adopt a documented process for restricting or removing unlawful/infringing content and repeat abuse, consistent with the site's legal status and applicable Indian law. This template is not a legal notice-and-takedown procedure until reviewed and completed by counsel.</p></div>`,
        deletion:`<div class="trust-policy"><p><b>Data rights and account deletion · Current build limitation.</b></p><h3>How to request</h3><p>Before launch, publish a real operator privacy/grievance email and a verified request workflow. A request should identify the account, verify control of the account, specify access/correction/erasure or withdrawal requested, and receive a confirmation and status update.</p><h3>What deletion must cover</h3><p>A production deletion workflow should remove or anonymize the authentication account, profile, saved greetings, shared links, uploaded private media, feedback/support records and relevant derived data, subject to legal retention exceptions. Backups should expire under a documented schedule and must not be presented as instantly erased.</p><h3>Current status</h3><p>This package does not yet perform self-service deletion of Supabase Auth accounts. The preview Help Centre form stores data locally only and does not reach the operator. Do not advertise account deletion as available until a secure server-side workflow and verified contact are deployed.</p><h3>India requirements</h3><p>Prepare for rights, grievance, erasure and consent-withdrawal obligations under the DPDP framework as the relevant provisions commence. Provide a practical process now and have timelines reviewed against the law applicable on the actual launch date.</p></div>`
      };
      trustRating=5;
      if(policies[kind]){trustTitle.textContent=({security:'Security policy',acceptable:'Acceptable use policy',cookies:'Cookies & local storage',privacy:'Privacy notice',terms:'Terms of service',community:'Community guidelines',copyright:'Copyright & content',deletion:'Data rights & account deletion'})[kind];trustBody.innerHTML=policies[kind]}
      else if(kind==='review'){
        trustTitle.textContent='Share your Celebriya review';trustBody.innerHTML=`<form class="trust-form" id="trustReviewForm"><label class="trust-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabindex="-1" autocomplete="off"/></label><label>Your rating</label><div class="trust-rating" id="trustRating">${[1,2,3,4,5].map(n=>`<button type="button" data-trust-rating="${n}" class="${n===5?'selected':''}" aria-label="${n} stars">★</button>`).join('')}</div><label>What worked well?<select name="kind"><option>Overall experience</option><option>Website design</option><option>Greeting creation</option><option>Animations and celebrations</option><option>Sharing across devices</option><option>Accessibility and performance</option></select></label><label>Your review<textarea name="message" minlength="8" maxlength="1500" required placeholder="Tell us what you liked and what we should improve..."></textarea></label><label>Optional email for follow-up<input name="email" type="email" maxlength="180" placeholder="you@example.com"></label><button class="btn primary" type="submit">Submit review</button><p class="trust-note">Preview mode: your review is saved in this browser only. It is not publicly displayed or sent to the owner until a secure backend inbox is connected.</p></form>`;
        $('#trustBody');
        setTimeout(()=>{$$('#trustRating button').forEach(b=>b.addEventListener('click',()=>{trustRating=Number(b.dataset.trustRating);$$('#trustRating button').forEach(x=>x.classList.toggle('selected',Number(x.dataset.trustRating)<=trustRating))}));$('#trustReviewForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget);if(String(f.get('website')||'')){toast('Review could not be accepted.');return}const message=String(f.get('message')||'').trim(),email=String(f.get('email')||'').trim(),now=Date.now();if(message.length<8||message.length>1500){toast('Please enter 8–1,500 characters.');return}if(now-Number(sessionStorage.getItem('wishverse.review.last')||0)<30000){toast('Please wait before submitting another review.');return}const button=e.currentTarget.querySelector('button[type="submit"]');button.disabled=true;try{if(backendMode){if(!cloudUser){trustModal.classList.remove('open');openAuth('signin','home');toast('Sign in, then reopen Leave a review to submit online.');return;}const {error}=await cloudClient.rpc('submit_wishverse_feedback',{p_kind:'Review',p_message:`Review category: ${String(f.get('kind')||'Overall experience')}\n\n${message}`,p_rating:trustRating,p_contact_email:email||null});if(error)throw error;toast('Thank you — your review reached the Celebriya owner inbox.')}else if(isLocalPreview()){const items=read(trustReviewKey,[]);items.unshift({id:crypto.randomUUID?.()||String(Date.now()),rating:trustRating,category:f.get('kind'),message,email,createdAt:new Date().toISOString(),status:'New'});if(!safeSet(trustReviewKey,JSON.stringify(items)))throw new Error('Could not save this review in browser storage.');toast('Thank you — your review is saved on this device.')}else{throw new Error('The secure online review service is not connected yet.')}sessionStorage.setItem('wishverse.review.last',String(now));trustModal.classList.remove('open');void renderTrustInbox();}catch(err){toast(err.message||'Review could not be submitted.');button.disabled=false;}})},0);
      }else if(kind==='feedback'){
        trustTitle.textContent='Help shape Celebriya';
        const prefill=window.wishVerseFeedbackPrefill||'';window.wishVerseFeedbackPrefill='';
        trustBody.innerHTML=`<p class="trust-note">Share an idea, request a tool, report a bug or suggest a UI improvement. Please do not include passwords, API keys, OTPs or other people's private information.</p><form class="trust-form" id="trustFeedbackForm"><label class="trust-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabindex="-1" autocomplete="off"/></label><label>What kind of feedback is this?<select name="kind" required><option value="Feature request">Feature request</option><option value="New tool idea">New tool idea</option><option value="UI/UX suggestion">UI/UX suggestion</option><option value="Bug report">Bug report</option><option value="Accessibility">Accessibility</option><option value="Security concern">Security concern (responsible report)</option><option value="General feedback">General feedback</option></select></label><label>Tell us what you would like to see or what went wrong<textarea name="message" minlength="10" maxlength="1800" required placeholder="What should we add, improve or fix? Include the page and steps only if reporting a bug…">${escapeHTML(prefill)}</textarea></label><label>Optional email for follow-up<input name="email" type="email" maxlength="180" placeholder="you@example.com" autocomplete="email"></label><button class="btn primary" type="submit">Send feedback ✦</button><p class="trust-note">Online feedback requires a signed-in Celebriya account and a configured database. In local preview, it is saved only in this browser. Feedback is private to the owner team and is not automatically posted publicly.</p></form>`;
        setTimeout(()=>$('#trustFeedbackForm')?.addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget);if(String(f.get('website')||'')){toast('Feedback could not be accepted.');return;}const now=Date.now();if(now-Number(sessionStorage.getItem('wishverse.feedback.last')||0)<30000){toast('Please wait before sending more feedback.');return;}const kind=String(f.get('kind')||'General feedback'),message=String(f.get('message')||'').trim(),email=String(f.get('email')||'').trim();if(message.length<10||message.length>1800){toast('Please enter 10–1,800 characters.');return;}const button=e.currentTarget.querySelector('button[type="submit"]');button.disabled=true;button.textContent='Sending…';try{if(backendMode){if(!cloudUser){trustModal.classList.remove('open');openAuth('signin','home');toast('Sign in, then reopen Feedback & ideas to submit online.');return;}const {error}=await cloudClient.rpc('submit_wishverse_feedback',{p_kind:kind,p_message:message,p_rating:null,p_contact_email:email||null});if(error)throw error;toast('Thank you — your feedback reached the Celebriya owner inbox.');}else if(isLocalPreview()){const items=read('wishverse.productFeedback.v1',[]);items.unshift({id:crypto.randomUUID?.()||String(Date.now()),category:kind,message,email,createdAt:new Date().toISOString(),status:'New'});if(!safeSet('wishverse.productFeedback.v1',JSON.stringify(items)))throw new Error('Browser storage is unavailable.');toast('Feedback saved on this device only.');}else{throw new Error('The secure online feedback service is not connected yet. Please try again after launch.');}sessionStorage.setItem('wishverse.feedback.last',String(now));trustModal.classList.remove('open');void renderTrustInbox();}catch(err){toast(err.message||'Feedback could not be sent.');button.disabled=false;button.textContent='Send feedback ✦';}}),0);
      }else{
        trustTitle.textContent='Celebriya Help Centre';trustBody.innerHTML=`<p class="trust-note">You can submit a support request at any time. This form is available 24/7; replies are not guaranteed to be immediate until a staffed support channel is configured.</p><form class="trust-form" id="trustSupportForm"><label class="trust-honeypot" aria-hidden="true">Leave this field empty<input name="website" tabindex="-1" autocomplete="off"/></label><label>What do you need help with?<select name="topic"><option>Account deletion or personal-data request</option><option>Account and sign-in</option><option>Greeting creation</option><option>Sharing link or another device</option><option>General help with the website</option><option>Report content or safety issue</option><option>Bug or technical problem</option><option>Other</option></select></label><label>Describe the issue<textarea name="message" minlength="8" maxlength="2000" required placeholder="Tell us what happened, and what device/browser you use..."></textarea></label><label>Email for reply<input name="email" type="email" maxlength="180" required placeholder="you@example.com"></label><button class="btn primary" type="submit">Submit support request</button><p class="trust-note">This form is a local preview only and does not delete cloud accounts or send a ticket. Before launch, connect a verified server-side ticket/deletion workflow and publish the operator contact details.</p></form>`;
        setTimeout(()=>{$('#trustSupportForm')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);if(String(f.get('website')||'')){toast('Request could not be accepted.');return}if(Date.now()-Number(sessionStorage.getItem('wishverse.support.last')||0)<30000){toast('Please wait before submitting another support request.');return}sessionStorage.setItem('wishverse.support.last',String(Date.now()));const items=read(trustSupportKey,[]);items.unshift({id:crypto.randomUUID?.()||String(Date.now()),topic:f.get('topic'),message:String(f.get('message')).trim(),email:String(f.get('email')).trim(),createdAt:new Date().toISOString(),status:'Open'});if(!safeSet(trustSupportKey,JSON.stringify(items))){toast('Could not save this request in browser storage.');return}toast('Support request saved on this device.');trustModal.classList.remove('open');renderTrustInbox()})},0);
      }
      trustModal.classList.add('open');$('#trustClose').focus();
    }
    async function renderTrustInbox(){const host=$('#adminTrustInbox');if(!host)return;const reviews=read(trustReviewKey,[]),tickets=read(trustSupportKey,[]),ideas=read('wishverse.productFeedback.v1',[]);let all=[...reviews.map(x=>({...x,_type:'Review'})),...tickets.map(x=>({...x,_type:'Support'})),...ideas.map(x=>({...x,_type:'Local feedback'}))];if(hasCloudOwner()){const {data,error}=await cloudClient.rpc('owner_list_wishverse_feedback');if(!error&&Array.isArray(data))all=[...all,...data.map(x=>({...x,_type:x.kind==='Review'?'Review':'Feedback',category:x.kind,message:x.message,email:x.contact_email||'No reply email',createdAt:x.created_at,status:x.status}))];else if(error)console.warn('Owner feedback inbox unavailable.',error);}all.sort((a,b)=>String(b.createdAt).localeCompare(String(a.createdAt)));host.innerHTML=all.length?all.map(x=>`<article class="trust-ticket"><b>${escapeHTML(x._type)} · ${escapeHTML(x.category||x.topic||'Feedback')}</b><div>${x.rating?`<span style="color:#f3d28e">${'★'.repeat(x.rating)}${'☆'.repeat(5-x.rating)}</span>`:''}</div><p>${escapeHTML(x.message||'')}</p><small>${escapeHTML(x.email||'No reply email')} · ${escapeHTML(new Date(x.createdAt).toLocaleString())} · ${escapeHTML(x.status||'New')}</small></article>`).join(''):'<p class="trust-note">No product feedback, reviews or support requests have been submitted yet.</p>'}
    document.addEventListener('click',e=>{const b=e.target.closest('[data-trust-open]');if(b){window.wishVerseFeedbackPrefill=b.dataset.prefillFeedback||'';trustOpen(b.dataset.trustOpen);}});
    $('#trustClose')?.addEventListener('click',()=>trustModal.classList.remove('open'));trustModal?.addEventListener('click',e=>{if(e.target===trustModal)trustModal.classList.remove('open')});document.addEventListener('keydown',e=>{if(e.key==='Escape')trustModal?.classList.remove('open')});
    renderTrustInbox();
  })();
