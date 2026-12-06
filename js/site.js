(function($){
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