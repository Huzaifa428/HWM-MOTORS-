import Swal from 'https://cdn.jsdelivr.net/npm/sweetalert2@11/+esm'

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const supabaseUrl = 'https://efixfvglgsidozfldalw.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVmaXhmdmdsZ3NpZG96ZmxkYWx3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ3NjM4NDAsImV4cCI6MjA3MDMzOTg0MH0.hnUYnb7sPgSZz5W4XNznA4260mfpHwoeuf3g4BJzoTg'
const supabase = createClient(supabaseUrl, supabaseKey)


document.addEventListener('DOMContentLoaded', () => {
  const sbtn = document.getElementById('sbtn');
  if (sbtn) {
    sbtn.addEventListener('click', async(e) => {
      e.preventDefault();
let email = document.getElementById('semail').value.trim();
  let password = document.getElementById('spass').value.trim();

  const { data, error } = await supabase.auth.signUp({ email, password });


if (error) {
  Swal.fire({
          title: 'Access Restricted',
          text: 'Please Enter A Valid Email And Password.',
          icon: 'warning',
          background: 'rgba(0,0,0,1)',
          color: '#ff392b',
          confirmButtonColor: '#ba0c0c',
          confirmButtonText: 'OK'
        });
} else {
  Swal.fire({
          title: 'SignUp Successsful!',
          text: 'Thanks For Signing Up To Our Website.',
          icon: 'success',
           background: 'rgba(0,0,0,1)',
          color: '#54ff51ff',
          confirmButtonColor: '#15720dff',
          confirmButtonText: 'OK'
        }).then(() => {
    window.location.href = 'welcome.html';
  });
}
    });
  }
  const lbtn = document.getElementById('lbtn');
  if (lbtn) {
    lbtn.addEventListener('click', async(e) => {
      e.preventDefault();
let email = document.getElementById('lemail').value.trim();
  let password = document.getElementById('lpass').value.trim();

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

if (error) {
 Swal.fire({
          title: 'Access Restricted',
          text: 'Please Enter A Valid Email And Password.',
          icon: 'warning',
          background: 'rgba(0,0,0,1)',
          color: '#ff392b',
          confirmButtonColor: '#ba0c0c',
          confirmButtonText: 'OK'
        });
} else {
 Swal.fire({
          title: 'SignIn Successsful!',
          text: 'Thanks For Signing In To Our Website.',
          icon: 'success',
          background: 'rgba(0,0,0,1)',
          color: '#54ff51ff',
          confirmButtonColor: '#15720dff',
          confirmButtonText: 'OK'
        }).then(() => {
    window.location.href = 'welcome.html';
  });
}


    });
  }
});


  
document.addEventListener('DOMContentLoaded', () => {
  ['home-btn', 'about-btn', 'contact-btn'].forEach(id => {
    if (document.getElementById(id)) {
      document.getElementById(id).addEventListener('click', e => {
        e.preventDefault();
        Swal.fire({
          title: 'Access Restricted',
          text: 'Please login/signup To View This Website.',
          icon: 'warning',
          background: 'rgba(0,0,0,0.9)',
          color: '#ff392b',
          confirmButtonColor: '#ba0c0c',
          confirmButtonText: 'OK'
        });
      });
    }
  });
});


