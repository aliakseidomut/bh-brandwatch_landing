const streamExamples={
 all:{title:'Продукт нравится.<br>Упаковка подводит.',quotes:['«Хороший состав, но коробка помята»','«Упаковка снова порвалась»','«Вкус отличный. Крышка протекла»'],action:'Упаковку и условия доставки — отдельно от качества самого продукта.'},
 social:{title:'Рекомендации и сомнения<br>в одном обсуждении.',quotes:['«Посоветуйте: подойдёт для чувствительной кожи?»','«Пользуюсь месяц, нравится текстура»','«На упаковке не хватает пояснений»'],action:'Насколько понятно описаны свойства продукта и кому он подходит.'},
 market:{title:'Товар хвалят.<br>Коробка не выдерживает.',quotes:['«Качество хорошее, но коробка помята»','«Пришло в повреждённой упаковке»','«Заказываю второй раз — снова разрыв»'],action:'Связаны ли жалобы с определённой партией товара или условиями доставки.'},
 maps:{title:'В разных филиалах —<br>одна и та же очередь.',quotes:['«Вечером работает только одна касса»','«Ассортимент нравится, но долго ждать»','«В выходные очередь до отдела выпечки»'],action:'Загрузку касс и график сотрудников в часы пик по каждому филиалу.'},
 telegram:{title:'Одна проблема<br>становится обсуждением.',quotes:['«Кто ещё столкнулся с протекающей крышкой?»','«У меня такая же история»','«Сам продукт нравится, но упаковку бы улучшить»'],action:'Исходное обсуждение и повторяемость жалобы, прежде чем оценивать масштаб.'}
};
const streamControls=[...document.querySelectorAll('[data-stream]')];
const streamResult=document.querySelector('#stream-result');
const streamHub=document.querySelector('.stream-hub');
streamControls.forEach(control=>control.addEventListener('click',()=>{
 streamControls.forEach(item=>item.setAttribute('aria-pressed',String(item===control)));
 const example=streamExamples[control.dataset.stream];
 streamResult.querySelector('h3').innerHTML=example.title;
 const quotes=streamResult.querySelector('.stream-quotes');
 quotes.replaceChildren(...example.quotes.map(text=>{const p=document.createElement('p');p.textContent=text;return p;}));
 streamResult.querySelector('.stream-conclusion p').textContent=example.action;
 streamHub.classList.remove('replay');
 requestAnimationFrame(()=>requestAnimationFrame(()=>streamHub.classList.add('replay')));
}));
