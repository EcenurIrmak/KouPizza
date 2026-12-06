(function($){
if (window.matchMedia('(max-width: 991.98px)').matches || 'ontouchstart' in window) {
  $('nav .dropdown').off('mouseenter mouseleave');
}
$('#ftco-nav .dropdown-toggle').off('click');
var ANA = { 'Ürünlerimiz': 'urunler.html', 'Birimlerimiz': 'birim-subeler.html' };
var dokunmatik = ('ontouchstart' in window);
$('#ftco-nav .dropdown-toggle').on('click', function (e) {
  var hedef = ANA[$.trim($(this).text())];
  if (hedef && window.innerWidth >= 992 && !dokunmatik) { e.preventDefault(); location.href = hedef; }
});
$('#ftco-nav .dropdown').on('focusin', function () {
  if (window.innerWidth >= 992) $(this).addClass('show').find('.dropdown-menu').addClass('show');
}).on('focusout', function (e) {
  if (window.innerWidth >= 992 && !this.contains(e.relatedTarget)) $(this).removeClass('show').find('.dropdown-menu').removeClass('show');
});
$(document).on('click','.slider-item[data-href]',function(e){if(!$(e.target).closest('a,button').length)location.href=$(this).data('href');});
var kat=new URLSearchParams(location.search).get('kat');
if($('#kat-filtre').length){kat=kat||'Tümü';$('#kat-filtre .nav-link').each(function(){if($(this).text().indexOf(kat==='Tümü'?'Tümü':kat)===0)$(this).addClass('active').attr('aria-current','page');});
if(kat!=='Tümü')$('.urun').each(function(){$(this).toggle($(this).data('kat')===kat);});}
$('#oneri-formu').on('submit',function(e){e.preventDefault();var ok=true;$(this).find('[required]').each(function(){if(!this.value.trim())ok=false;});
var m=$('#f-mail').val();if(!ok||!/^\S+@\S+\.\S+$/.test(m)){$('#form-sonuc').text('Lütfen tüm alanları doldurun ve geçerli bir e-posta girin.').css('color','#ff8080');return;}
var body='Gönderen: '+$('#f-ad').val()+' <'+m+'>\n\n'+$('#f-icerik').val();
location.href='mailto:pizza@kou.example?subject='+encodeURIComponent($('#f-baslik').val())+'&body='+encodeURIComponent(body);
$('#form-sonuc').text('Teşekkürler! Mesajınız müşteri ilişkileri temsilcisine iletilmek üzere hazırlandı.').css('color','#fac564');this.reset();});
})(jQuery);
