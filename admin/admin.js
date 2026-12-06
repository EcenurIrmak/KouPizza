(function($){function toast(m,e){$('#toast').attr('class','alert admin-toast '+(e?'alert-danger':'alert-success')).text(m).prop('hidden',false);setTimeout(function(){$('#toast').prop('hidden',true)},3000)}
$(document).on('click','.sil',function(){if(window.confirm('Bu kaydı silmek istiyor musunuz?'))$(this).closest('tr').remove();});
$('.admin-form').on('submit',function(e){e.preventDefault();var ok=true,f=this;$(f).find('[required]').each(function(){var v=!!this.value.trim();$(this).toggleClass('is-invalid',!v);if(!v)ok=false;});
if(!ok){toast('Lütfen zorunlu alanları doldurun.',1);return;}
var t=$(f).data('tablo');if(t){var c=String($(f).data('cols')).split(','),tr='<tr>';c.forEach(function(n){var el=f.elements[n],v=el?(el.type==='file'?Array.from(el.files).map(function(x){return x.name}).join(', ')||'—':el.value):'';tr+='<td>'+$('<i>').text(v).html()+'</td>';});
tr+='<td><button class="btn btn-sm btn-outline-danger sil" type="button">Sil</button></td></tr>';$(t+' tbody').prepend(tr);}
f.reset();toast('Kayıt eklendi (demo: sunucuya gönderilmez).');});})(jQuery);