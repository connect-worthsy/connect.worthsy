(function(){'use strict';
const login=document.getElementById('worthsyGoogleLogin'),logout=document.getElementById('worthsyGoogleLogout'),status=document.getElementById('firebaseAuthStatus');
if(!login||!window.firebase)return;
const config={apiKey:'AIzaSyDxBGEZnGnCdUQftwS-QgOVMH5h9WNzecE',authDomain:'connect1worthsy.firebaseapp.com',projectId:'connect1worthsy',storageBucket:'connect1worthsy.firebasestorage.app',messagingSenderId:'655885819600',appId:'1:655885819600:web:333ab84dac36a82f7408d5'};
try{if(!firebase.apps.length)firebase.initializeApp(config);const auth=firebase.auth();
login.addEventListener('click',async function(){status.textContent='Opening Google sign-in…';login.disabled=true;try{const result=await auth.signInWithPopup(new firebase.auth.GoogleAuthProvider());const user=result.user;localStorage.setItem('worthsy-account-profile',JSON.stringify({name:user.displayName||'',email:user.email||''}));const n=document.getElementById('profileName'),e=document.getElementById('profileEmail');if(n)n.value=user.displayName||'';if(e)e.value=user.email||'';status.textContent='Signed in as '+(user.email||'your Google account')+'.'}catch(error){status.textContent=(error&&error.code==='auth/unauthorized-domain')?'Google sign-in is not enabled for this website domain in Firebase.':(error.message||'Google sign-in failed.');}finally{login.disabled=false;}});
logout.addEventListener('click',async function(){try{await auth.signOut();status.textContent='Signed out.';}catch(e){status.textContent=e.message||'Sign-out failed.';}});
auth.onAuthStateChanged(function(user){logout.hidden=!user;if(user){const n=document.getElementById('profileName'),e=document.getElementById('profileEmail');if(n&&!n.value)n.value=user.displayName||'';if(e&&!e.value)e.value=user.email||'';status.textContent='Google account connected: '+(user.email||'signed in')+'.';}});
}catch(e){status.textContent='Firebase could not initialize: '+(e.message||'configuration error');}
})();
