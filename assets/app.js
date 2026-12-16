(function(){
  var PHONE = '+12706181031';
  var form = document.getElementById('bookForm');
  var err = document.getElementById('formErr');
  document.querySelectorAll('[data-service]').forEach(function(a){
    a.addEventListener('click', function(){
      var sel = document.getElementById('svcSelect');
      var v = a.getAttribute('data-service');
      for (var i=0;i<sel.options.length;i++){ if(sel.options[i].value===v){ sel.selectedIndex=i; break; } }
    });
  });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var f = form.elements;
    var name = f.name.value.trim(), phone = f.phone.value.trim();
    if(!name || !phone){ err.hidden = false; return; }
    err.hidden = true;
    var lines = ['Hi Cool Concepts! I\'d like to request an appointment.',
      'Name: ' + name,
      'Phone: ' + phone];
    if(f.vehicle.value.trim()) lines.push('Vehicle: ' + f.vehicle.value.trim());
    lines.push('Service: ' + f.service.value);
    if(f.day.value.trim()) lines.push('Preferred day: ' + f.day.value.trim());
    if(f.notes.value.trim()) lines.push('Notes: ' + f.notes.value.trim());
    var body = encodeURIComponent(lines.join('\n'));
    var isiOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    window.location.href = 'sms:' + PHONE + (isiOS ? '&' : '?') + 'body=' + body;
  });
})();
