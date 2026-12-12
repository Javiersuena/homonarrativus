const header=document.querySelector('[data-header]');
const footer=document.querySelector('[data-footer]');
if(header) header.innerHTML=`
<header class="site-header">
  <nav class="site-nav" aria-label="Navegaci&oacute;n principal">
    <a href="/index.html" class="brand" aria-label="Homo Narrativus, inicio">HOMO NARRATIVUS</a>
    <button class="mobile-toggle" type="button" aria-label="Abrir men&uacute;" aria-controls="main-navigation" aria-expanded="false"><span aria-hidden="true">&#9776;</span></button>
    <div class="navlinks" id="main-navigation">
      <a href="/index.html">Inicio</a>
      <a href="/index.html#trilogia">Trilog&iacute;a</a>
      <a href="/index.html#cuaderno">Cuaderno</a>
      <a href="/autor.html">Autor</a>
      <a href="/index.html#proyectos">Atlas y proyectos</a>
      <a href="/index.html#contacto">Contacto</a>
    </div>
  </nav>
</header>`;
if(footer) footer.innerHTML=`
<footer class="closing-band" id="contacto">
 <div class="closing-container">
   <div class="closing-top">
     <div class="closing-identity">
       <img class="closing-mark" src="/assets/homo-logo-circular-oficial.png" alt="Emblema circular original de Homo Narrativus, Domingo Ferrandis" width="185" height="185" loading="lazy">
       <span class="section-kicker">HOMO NARRATIVUS</span>
       <h2>Ser <span>&middot;</span> Vivir <span>&middot;</span> Encarnar</h2>
       <p>Un mismo cerebro</p>
     </div>
     <div class="closing-author" id="autor">
       <span class="section-kicker">EL AUTOR</span>
       <h3><a href="/autor.html">Domingo Ferrandis</a></h3>
       <p>Neurociencia, filosof&iacute;a y teatro</p>
       <div class="official-link"><span>WEB OFICIAL DEL AUTOR</span><span class="awaiting">Enlace pendiente</span></div>
       <div class="contact-link"><span>CONTACTO EDITORIAL</span><span class="awaiting">Direcci&oacute;n pendiente</span></div>
     </div>
   </div>
   <div class="social-row" aria-label="Redes sociales oficiales de Homo Narrativus en preparaci&oacute;n">
     <span class="social-title">REDES SOCIALES</span>
     <div class="social-icons" role="list">
       <span class="social-item" role="listitem" title="Instagram: perfil en preparaci&oacute;n"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.4" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg><span>Instagram</span></span>
       <span class="social-item" role="listitem" title="TikTok: perfil en preparaci&oacute;n"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M14 3v12.4a4.4 4.4 0 1 1-4.4-4.4c.5 0 .9.06 1.4.2"/><path d="M14 3c.7 3 2.6 4.6 5.8 4.8v3.3c-2.2 0-4.4-.9-5.8-2.3"/></svg><span>TikTok</span></span>
       <span class="social-item" role="listitem" title="Facebook: perfil en preparaci&oacute;n"><svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M14.9 21v-8h2.7l.4-3.2h-3.1v-2c0-.9.3-1.6 1.6-1.6h1.7V3.4c-.3 0-1.3-.2-2.5-.2-2.6 0-4.4 1.6-4.4 4.6v2H8.4V13h2.9v8h3.6Z"/></svg><span>Facebook</span></span>
       <span class="social-item" role="listitem" title="YouTube: perfil en preparaci&oacute;n"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.3" y="5.5" width="19.4" height="13" rx="4"/><path d="m10 9 6 3-6 3Z" fill="currentColor" stroke="none"/></svg><span>YouTube</span></span>
       <span class="social-item" role="listitem" title="LinkedIn: perfil en preparaci&oacute;n"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.8" y="2.8" width="18.4" height="18.4" rx="2.1"/><circle cx="7.5" cy="8" r="1.2" fill="currentColor" stroke="none"/><path d="M7.5 11v6.5M12 17.5V11h3v.9c.5-.7 1.3-1.1 2.3-1.1 1.8 0 2 1.4 2 3.2v3.5M15 12v5.5"/></svg><span>LinkedIn</span></span>
     </div>
     <span class="social-state">Perfiles oficiales en preparaci&oacute;n</span>
   </div>
   <div class="closing-legal">
     <p class="disclaimer">Las opiniones e interpretaciones expresadas en esta web corresponden al autor y no representan necesariamente las posiciones de las instituciones con las que colabora.</p>
     <div class="legal-bottom"><span>&copy; 2026 Domingo Ferrandis &middot; Todos los derechos reservados</span><span>Aviso legal &middot; Privacidad &middot; Cookies &mdash; pendientes de revisi&oacute;n</span></div>
   </div>
 </div>
</footer>`;
await import('/js/ui.js');
