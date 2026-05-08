document.getElementById('f').onsubmit = function(e) {
  e.preventDefault();
  let ok = true;

  // Hide all errors
  document.querySelectorAll('.err').forEach(x => x.style.display = 'none');

  // 1. First Name - only alphabets, min 6
  if (!/^[A-Za-z]{6,}$/.test(fn.value))
    { e1.style.display='block'; ok=false; }

  // 2. Last Name - not empty
  if (!ln.value.trim())
    { e2.style.display='block'; ok=false; }

  // 3. Email - standard pattern name@domain.com
  if (!/^\S+@\S+\.\S+$/.test(em.value))
    { e3.style.display='block'; ok=false; }

  // 4. Password - min 6 characters
  if (pw.value.length < 6)
    { e4.style.display='block'; ok=false; }

  // 5. Mobile - 10 digits only
  if (!/^\d{10}$/.test(mb.value))
    { e5.style.display='block'; ok=false; }

  // 6. Address - not empty
  if (!ad.value.trim())
    { e6.style.display='block'; ok=false; }

  if (ok) alert('Registration Successful!');
}