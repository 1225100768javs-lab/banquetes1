(function(){
  var f = document.getElementById('cotizar');
  if(!f) return;
  var aviso = document.getElementById('aviso');
  var hoy = new Date().toISOString().slice(0,10);
  f.fecha.setAttribute('min', hoy);
  f.addEventListener('submit', function(e){
    e.preventDefault();
    if(!f.nombre.value.trim() || !f.evento.value || !f.fecha.value || !f.invitados.value){
      aviso.textContent = 'Completa nombre, tipo de evento, fecha e invitados.';
      return;
    }
    var p = f.fecha.value.split('-');
    var fecha = p[2] + '/' + p[1] + '/' + p[0];
    var msg = 'Hola, soy ' + f.nombre.value.trim() + '. Quiero cotizar un banquete para ' +
      f.evento.value + ' el ' + fecha + ' con ' + f.invitados.value + ' invitados.' +
      (f.notas.value.trim() ? ' ' + f.notas.value.trim() : '');
    aviso.textContent = 'Abriendo WhatsApp…';
    window.location.href = 'https://wa.me/524181102042?text=' + encodeURIComponent(msg);
  });
})();
