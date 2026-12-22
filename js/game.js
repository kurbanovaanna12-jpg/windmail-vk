'use strict';
const $=q=>document.querySelector(q), board=$('#board'), modal=$('dialog');
const levels=[["Первое письмо",["..#.","Bba#","..##","...A"]],["Мимо скалы",["b..a#",".A...","..#.B","##.##",".#..."]],["Два адреса",["..#.a","#.B.#",".#.#.",".....",".A#b."]],["Узкий пролив",["..b##","aA#.#",".....",".###.","...#B"]],["Обратный ветер",[".#....#","....#.b","a.##..A","..B#..#","####..#","...#...","##.##.#"]],["Первый рейс",["b...##.","###.###","##A...a","...#...",".##.##.","...#.B.","#....#."]],["Тихая бухта",["#..####","....#.#","####...","...#.#.",".a.##A.","##..#..",".##..Bb"]],["Дальний огонь",["....##.",".##b.##",".A.#..#","#.#...#",".#.#..#","a.###..","B......"]],["Два причала",["......#",".#.#.##","..#....","..##..#","#.#...b","a..#..A","B####.."]],["Лунный путь",["....#B.",".##....","...#.#a","#.#####","..##...","A.....#","....#b."]],["Синий мыс",["...#...",".#.###a","#####..","#...#C#","....BA#","....##.",".c..b#."]],["Шум прибоя",[".a#....","#...#..","#.#..#.",".#.#C#c","#.b..##","#A|...B","#..##.#"]],["Край отмели",[".##...#",".#....C","A#...B.",".-.#..#",".####.#","#a.#..#","#..cb.."]],["Ночной дозор",["c..b.#.","...###.",".#....#","BA#.#.#","###.#..",".#...C.","a..##.."]],["Ветер с юга",["#...#A##","Bc..#.b.",".a#|.#C.","....#.#.","..##....",".....###","#.....#.","##.#...."]],["Дальняя коса",[".#a...##","..|.#...","#..#.##.","..A...#B",".#|.#.#c","...#..#.","##C#b#..","....##.#"]],["Белый гребень",["#...##..",".#.A.#.c",".#..B#.#","##..#.b.",".#...##.",".C.#....","#.....#.","a..#.#.."]],["Забытый пирс",[".A###..b",".#.a..#C",".....###","....#.##","...#.#..","#..#....","..c.#..#","..B#..#."]],["Три скалы",["##..##..",".##...AC",".b.#.#.#",".#.-B...","..##..#.","..#.#...","#..a#...","c.####.."]],["Водоворот",["###..#..","#.....#.","......#.","..A#.#..","...#.-.b","...###c#","#.B##..#","aC#.###."]],["Две стрелки",["..#..#.#","..#..#..","..#...-.","B.#.#..#","....#.ba",".cC.#...","##.###..","#....A#."]],["Между скал",["##.#b.#.","..-..##a","...A.#B.",".#.#....","##c##..#",".##...##",".##.#C##","..##...#"]],["Струна воды",["#...#..#","..A#B#..","...a....","#b....#.","#..#.##.","#.....#.","#....#..","###..c#C"]],["Морской узел",["b.....#.","#..A....",".#.#.#..","##..#...","#.#..B.c","##..##.#","###...#C","##...a.."]],["Узкое горло",["##.##..B",".....a.c",".##..#..","C##.#A..","##.#....","#####.#.","#.#...#.","##b.#.#."]],["Лунный мост",["..B#...#","##....c#","##.#....",".###..#.","b...#C.#","#a...#.#",".###.A.#",".##.###."]],["Сквозной путь",["...##...","B|......","...##.#.","#####..#",".##a##A#","..#...C#",".##.b-c#","..#...#."]],["Тихая заводь",["......#.","..#.#...","....B..#","##..#.c.","ba#.#.#.","#C#.A-.#",".....#..","..###.#."]],["Край волны",["c...#.B.","........",".##....#","...##.a.","##..####","...#b.C.","##...A##","#....#.."]],["Каменный пояс",[".#####B#","#..#.#.#","..b###..","A#.#a##.","#..#....","..#....|",".c.#.#C.",".#....#."]],["Новый берег",["#a#..A#.","#.C#...|","#...#.#.",".....B#.",".b.#.#.#","..##....",".###.c..","#......#"]],["Глубокий риф",["..#..#..",".....#..","#.c.#...","#.##.B.C","..#b..A.","#.......",".#..##a#","#.##..#."]],["Огни вдали",["A.....##","#....###","......#.",".#...#.#",".##....#",".##.....","..a#..##","#Bb.Cc#."]],["Серый утёс",["...##.#.",".#......","...#....","...#..Ca","B##...b#","##.....#","#cA.##..","##..##.."]],["Окно в море",["#...#c##","......#.",".###..#.","...##A..","#..a#Bb.","###.##..",".....##.","#C..#..#"]],["Ветер с гор",["###..b..",".#.##..C","..#..#..","....#...","a.#.....","..#..##.","#...#.#A",".#..c#B."]],["Рваный парус",["####a...",".#.##..#","..#.##..",".##.#..#","Cb.##...",".##...#.",".###B...",".....Ac#"]],["Семь ветров",["##.#..#.","c..#.#.#","#B|..#.#","..A.#b..","###.....",".##.C#..",".....#.a",".-.####."]],["За туманом",[".A##a#B.","#....#..","#.###.#.","...####b","#.#.c.#.","...#...#","..#...C#","........"]],["Северный ход",["###A...#","C...##.#",".#####c#","...#.###","...##...",".b...##a",".#...#..","#B.#...."]],["Три письма",[".##...#.",".#......","####...a","b.....#.","######..",".#.##...","B..##.#c","AC.-...."]],["Изумруд",[".#...#.#","#.b##C#.",".#..#..c","..#....A",".......#","B#...#.#","####.#.#","...##a.#"]],["Россыпь звёзд",[".##.....","#..#.b##",".##.....","A##.....",".....###","B.##...#","...###.#",".##a..cC"]],["Общий курс",["..A..###","#.###..c","#..#...#","#..#.##.","##.C.#..","#...#..b","..B..#..","a#......"]],["Солёный след",[".######.","#..###.#",".##.A.#.","b#..#...",".#.#.#..","...#.##c","....a##.","B..#.C.#"]],["Долгий путь",["#####..#","#.#...#.","..#.#A..",".##c..B.","#.#..#..","##.##..#","#...b|..","#.#Ca.##"]],["Огни на рейде",["B.#..#b.","...#.#.#","##.#.c..",".#......","#....#.#","....#...","a#.C#..#","#.##..A."]],["Зов островов",["#A#....#","#..#..#c",".#C#.##.","...##...",".##.#a..","..#....#","#.....##","B..b..#."]],["Бирюза",[".#.c.A..","##.#.#..",".##..##.","#.###...",".##..#..",".#.C....","a.#....#","#B..#..b"]],["Три судьбы",["b...A...","....###c","##.#....","#....###","....#.#B",".##..#..","..###.#.",".C....a."]],["Два канала",[".......#","Ab#.....","..##..#.","..#..a#.","##c##.#.","..|.###.","##.#....","...BC.#."]],["Бегущая зыбь",["#...B.a.",".#.....#","..#.A..C","..#c|..#","####..##","##...#.#","b.......","###..##."]],["Час прилива",["...#...c",".##...##","...B..#A","..#..#..",".##..#.#","##C..b..",".....#..","#a.##.#."]],["На перепутье",[".......A",".#b##C#.",".##.#..#","##..#..#",".##..#..","#.aB..#.","..c#.#..","..#....#"]],["Лунная нить",[".#.a.##.","#.##....",".c####..","....#.#.",".##b#...","...#..C#","..#....#","#B...#A."]],["Смена курса",["###..c.#","a....##A","B..#....","#..#...#",".#..#.##","...C...#",".#...#b#","#.#....#"]],["Белые ночи",["#.C.....","#..#..a.","..###...",".....##.","A..b#...","##.###..","#....#B.","...##c.."]],["Тайный залив",["...#.##a",".....#..","..#.##..","#...###B",".A#...#.","b##.#...",".##...Cc","#....##."]],["Близкий свет",["##....#.","....#...","#...##.#","#.AcB#.#",".#.##...","b.#C...#","....#...",".a...##."]],["Тройной узел",["b#....#.",".....#.#","#.#...A.","...#..##","##.#B...","#...#.#C",".#..#..a","..#.c#.."]],["Лунный ключ",["..#..b.#","###..##.","c##A.C.#","..#..a..","...###..","##...##.","#B..L...","....####"]],["Золотые цепи",[".C..BL.A","#.#.#.-.","......#b","....#...","###...##","##....##","a..#..##","#.....c."]],["За воротами",[".#..#..#",".cB.##.#","........","#.#...#C","#..##.a#","#..##...",".##..#A#",".#...Lb."]],["Путь луны",[".#...#.A","...#.#.#","##.....#","a...####","..#L..##","B#.#...#",".#.#....","c.#b..C#"]],["Страж бухты",["#a..c#..","##....#.","#.#...##",".-.#.###",".#.b.##.","A.####.#","#CL..#..",".#B###.#"]],["Секрет замка",["#..#..bC","#..##L#.","#.#...#.","#.#.##A#",".#......","##.#....","a.B...#.","c##.###."]],["Ночной курьер",["##....##","#..#....","....#...","a.#..#b.","..####..",".L.##...",".#..c#..","#.B.#A.C"]],["Свет в окне",["....B...","###.....","#..#...a",".#.##C..","##b.#.A.","..#c.#..","###...L.","..##...#"]],["Арка прилива",["BLa.....","###..A..","#.#..##b","#.##...#","..#.#.#.","c#C.....","....#...","..#..#.."]],["Три огня",["A.#.b...",".##....#","..L.....","..#..#..","..#.....",".B#....#","#a#C....","..#.c..#"]],["Каменный ход",[".a.#.#B.",".#...#c#",".#.#.#..","..##A..#","..##..#.","..#.#.#.","#.L.b##.","##C#.#.."]],["За порогом",["##.#.B#.","..###..#","#.b.#..c","#....##A","##.#C#.a",".###L-.#","....###.","......#."]],["Медный порт",["..#...##",".Ca...##","...##...","....#...","###.....",".####.A.","#...###L","cb#...B."]],["Дальний звон",["B..##..#","c.##...b","..a#|..#","...#....","...#...C",".#.##.#.","##.#....","#A.L..##"]],["Млечный Путь",[".#......",".....#..","...##.a.","..##..#L","#.#A##CB","#.#.c#..","......#.",".b.#.#.#"]],["Старая карта",["..#....#","aB#.#...","#.###..b","..#.....",".##...#.","c##.....","A.#...#C","..L.#..."]],["Песнь ветра",["#....A##",".B##...#","..#.##L#",".#..##.#",".##.#Cb.",".a.##.##","....#.#.","c.##.#.#"]],["В плену скал",["a.#....c","..#b..C.",".##.....",".BL...#.","..##....","#.#.#...","A.#...#.","..##...."]],["Малый пролив",["..L....#","#.#.#...","A.#.b.#.",".a#.C...","..#.#...",".##.....","..#...#.",".B#.##c."]],["Час луны",["..##..C#","..#..cb.","..#.....","..###.-.",".A#..##.","#.#..#..","a.L..-..",".B#...#."]],["Большая вода",[".#..#.c.","#.#B###.","....#...",".a..#...","CA..#...","...##..b","....#...","....L..."]],["Седьмой вал",["#B..L.#.","...c#...",".#..#...","..#.#b..","#...#C..","#...#...",".A..#.#.","a..##..."]],["Дальняя почта",["...##..L",".#....#.","..#a##..","#..##..B","...b#...","C.#A.#.#",".#.##..#","#.#.c.#."]],["На границе",["..#c.##.","a.#....C","B##.##.#","..#.##..","..#...##","A.#..#.b","..L...#.","..#....."]],["Дикий берег",[".#.L....",".#A#....","...#...b","...#....","..##...C","..###...","..B#....","ac.##..#"]],["Северный луч",["....a#.#","B....#b.",".#.#.#..","#....#..","#....#..","#...c#..",".....#C.","A..#.L.#"]],["Синяя бездна",["#.#.....","A.L.....",".###....",".###..##","B.#..b..","..#.#..c","..#C#..#","a.#....#"]],["Против ветра",["....#.#.","A..cL...","#.#.##.#",".#..##.C","#..####.","B...#.#.","..#.#.#.","..a##b.."]],["Сквозь шторм",["###..#B#","..L....#","A####..c",".#...#.#",".#......",".C#.##..","...####.","#a.b###."]],["До рассвета",["....#...","....L...","c...#..#","....#.#.","#...#...","A...#..b","....#...","B#a###C."]],["Звёздный мыс",["C.#....b","#.#...##","ca##....","..##....","A.###.##",".BL...#.",".##.....","..#...#."]],["Лунный свет",["ca#...#.","..#..#..",".A#....#","#.#.....","B.#.#...","..L...#.","..#b...#","..#...C."]],["Лёд и волны",["#.##....","A.L.....",".###....",".###..##","..#.....",".C#.##.b","..#.#..#","a.#c.B.#"]],["Гавань грёз",["c#.#.#..","a.##....","...#.##.","##.###.#","B..#.b##",".###....",".#AL....","...#.#C#"]],["Голос моря",[".#.#.##.","a.##....","...#....","##.###C#","..B#..b.",".###....",".#AL-...",".c.#.#.#"]],["Конец зимы",["###....#","..L....#","A####...",".#...#.#",".#....B#",".C#.##.c","...#.###","#a.b###."]],["Ветер стих",[".C##b...","#.##..##","ca##....","..##..B.","A.###..#","..L...#.",".##.....","..##..#."]],["Последний риф",[".#.#..#.","a.##B...","...#.#c.","##.###.#","C..#...#",".###....",".#AL....","..b#.#.#"]],["Луч маяка",["..#...##","#.L.#...","..###..#","..#...#.","..#.##c#","Aa#.....","B.#.b...","..#.C..#"]],["Возвращение",[".#.#.#..","a.##...b","...#C#..","##.###.#","...#...#",".###....",".#AL.c..","..B#.#.#"]]];
const chapters=['Лунная гавань','Рассвет','Тропические острова','Ледяной океан','Цветущая Япония','Вулканические острова','Северное сияние','Пиратская бухта','Штормовое море','Звёздный океан'];
const par=[6,12,15,18,27,24,27,27,30,30,27,27,27,33,33,33,33,33,36,39,33,33,33,36,36,39,39,42,42,45,39,39,42,42,45,45,45,45,48,48,39,39,42,42,42,42,42,45,48,51,48,48,48,48,48,51,51,51,54,57,48,51,51,51,54,54,54,57,57,60,54,54,57,57,57,60,60,60,60,66,60,60,63,66,66,66,69,69,69,69,66,69,75,75,75,75,78,78,78,81];
const directions=['Left','Up','Down','Right'];
const icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
$('#map').innerHTML=icon('M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z');
$('#help').innerHTML=icon('M8 8a4 4 0 1 1 6 3.5Q12 13 12 15M12 19h.1');
$('#undo').innerHTML=icon('M9 5 3 11l6 6M4 11h10q7 0 7 8');
$('#reset').innerHTML=icon('M4 10a8.3 8.3 0 1 1 .8 7M4 4v6h6');
const art=d=>'<svg viewBox="0 0 100 100">'+d+'</svg>';
const wake='<ellipse cx="50" cy="82" rx="43" ry="7" fill="#61f7ed" opacity=".34"/><path d="M16 87q13 4 32 2m10-1h12" stroke="#92fffa" stroke-width="2" fill="none"/>';
const rock=art(wake+'<path fill="#183452" d="M6 76 26 33 46 18 62 32 72 56 84 54 94 78 69 84 31 84Z"/><path fill="#6386ac" d="M6 76 26 33 46 18 33 64ZM49 80 70 53 84 54 72 69Z"/><path fill="#afc7d7" d="M26 33 46 18 62 32 44 29 20 46Z"/><path fill="#34517b" d="M44 29 62 33 69 53 49 80 33 64Z"/>' );
function symbol(k,x,y,r){
 return '<g transform="translate('+x+' '+y+') scale('+r+')" fill="'+(k===2?'#63ffde':k?'#ff8b89':'#ffce5c')+'"><circle r="14" fill="#132f52"/><path d="'+(k===2?'M0 -11 8 0 0 11 -8 0Z':k?'M0-11 3-4 11-3 5 2 7 10 0 6-7 10-5 2-11-3-3-4Z':'M4-10A10 10 0 1 0 10 4A10 10 0 0 1 4-10')+'"/></g>';
}
const fleetNames=['Бумажный','Деревянный','Парусник','Пиратский','Викинг','Императорский','Ледяной','Золотой','Космический','Легендарный','Северная звезда'];
const prices=[0,200,400,600,800,1000,1500,2000,3000,5000,0],daily=[50,75,100,150,200,300,500];
let prefs={owned:[0],skin:0,days:0,last:'',music:35,fx:65},prize=0;
function vessel(k,id=prefs.skin){
 if(!id)return paper(k);
 const flag=['#ffcf51','#ff808b','#4ffbda'][k];
 const sails=['',
 '<path fill="#ffe5ae" d="M47 13 19 52H47Z"/><path fill="#e47745" d="M52 24 78 52H52Z"/>',
 '<path fill="#fffdf3" d="M45 6Q15 20 9 54L45 47ZM50 12 89 51 50 46Z"/><path fill="#51c5ec" d="M25 29 45 15V24L18 40Z"/>',
 '<path fill="#191933" stroke="#e9b574" d="M21 15H77Q68 34 79 52Q50 44 20 52Q30 34 21 15"/><path stroke="white" stroke-width="3" d="M39 24 60 41M39 41 60 24"/><circle fill="#fff" cx="50" cy="30" r="8"/><path stroke="#18172a" stroke-width="4" d="M46 30h2m4 0h2"/>',
 '<path fill="#fff0cf" d="M25 12H75V48H25Z"/><path stroke="#db5141" stroke-width="10" d="M30 12V48M50 12V48M70 12V48"/><path stroke="#fdd374" fill="none" stroke-width="5" d="M87 64Q100 30 85 39L90 44M14 64Q0 30 15 39L10 44"/>',
 '<path fill="#b62748" stroke="#ffdb6c" stroke-width="3" d="M16 50 32 19 48 10V50ZM53 13 72 22 85 51H53ZM24 35H78"/>',
 '<path fill="#affaff" d="M8 57 37 9 42 46 58 2 88 53Z"/><path fill="#44bdfc" d="M37 9 18 55 42 46ZM58 2 53 53 80 54Z"/><path fill="white" d="M58 2 70 35 55 26Z"/>',
 '<path fill="#ffb629" stroke="#fff4af" stroke-width="3" d="M18 45 9 14 33 31 50 5 66 31 91 14 81 45Z"/><path fill="#f46248" d="M50 20 57 30 50 40 43 30Z"/>',
 '<ellipse cx="50" cy="46" rx="26" ry="25" fill="#76e7ff" stroke="#ded5ff" stroke-width="4"/><path fill="#5745ad" d="M18 64 6 18 36 50H64L94 18 82 64Z"/><path fill="white" d="M35 41Q38 25 58 27Z"/>',
 '<path fill="#ffcf60" d="M48 54 3 12 9 39 21 44 9 44 33 66H67L91 44 79 44 91 39 97 12 52 54Z"/><path fill="#fe6868" stroke="#fff1bc" stroke-width="3" d="M50 3 67 34 50 58 33 34Z"/>',
 '<path fill="#b889ff" stroke="#cdf7ff" stroke-width="2" d="M12 52 47 4V52ZM53 10 88 52H53Z"/><path fill="#fff" d="M50 12 55 28 72 33 55 38 50 54 45 38 28 33 45 28Z"/>'
 ];
 const hull=['','#a95530','#3677bc','#4b2c39','#95462d','#b72b35','#3c8adc','#cc760e','#7054c2','#752e6e','#524197'][id];
 return art(wake+(id<6?'<path stroke="#fce0a7" stroke-width="3" d="M50 57V5"/><path fill="'+flag+'" d="M50 2 72 8 50 13Z"/>':'')+sails[id]+'<path fill="'+hull+'" stroke="#ffe6aa" stroke-width="2" d="M5 53Q50 59 95 53L77 80H23Z"/><path stroke="'+flag+'" stroke-width="5" d="M15 64H85"/>'+symbol(k,50,64,1.14));
}
function earnings(recordsToCount=records){
 let sum=0;
 recordsToCount.forEach((v,i)=>{if(v)sum+=v===par[i]?100:50});
 for(let j=0;j<100;j+=10)if(recordsToCount.slice(j,j+10).filter(Boolean).length===10)sum+=500;
 return sum;
}
function balance(results=records,settings=prefs){
 const cycle=daily.reduce((a,b)=>a+b,0);
 return 50*(settings.bonuses?.length||0)+earnings(results)+Math.floor(settings.days/7)*cycle+daily.slice(0,settings.days%7).reduce((a,b)=>a+b,0)-settings.owned.reduce((a,b)=>a+prices[b],0);
}
function today(){
 const d=new Date(platform.now());
 if(platform.ready)return new Date(d.getTime()+10800000).toISOString().slice(0,10);
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}

function yuki(v){return '<span class="yuki">'+v.toLocaleString('ru-RU')+' Юки</span>'}
function cash(note=''){
 return (note?'<div class="credit" role="status">'+note+'</div>':'')+'<div class="cash '+(note?'paid':'')+'">Баланс · '+yuki(balance())+'</div>';
}
function purchase(cost){
 const left=balance()-cost;
 return '<div class="purchase"><div>Цена '+yuki(cost)+'</div><div>У тебя '+yuki(balance())+'</div><div>'+(left<0?'Не хватает ':'Останется ')+yuki(Math.abs(left))+'</div></div>';
}
function badges(){
 for(const el of [$('#wallet'),$('#funds')])el.innerHTML=yuki(balance());
 $('#gift').classList.toggle('ready',today()>prefs.last);
}
function storeFleet(){
 menu('Верфь',cash()+'<div class="fleet"></div><p class="fine">Юки действуют только в WindMail. За первое прохождение получишь 50 Юки, за идеальный маршрут ещё 50. За весь мир — 500 Юки. Кораблики меняют только внешний вид.</p>',[['Назад',()=>modal.close()]]);
 fleetNames.forEach((name,i)=>{
  const b=document.createElement('button'),owned=prefs.owned.includes(i);
  b.className=prefs.skin===i?'chosen':'';
  b.innerHTML=vessel(0,i)+'<strong>'+name+'</strong><span>'+(prefs.skin===i?'Выбран':owned?'Выбрать':i===10?'День 7':yuki(prices[i]))+'</span>';
  b.onclick=()=>{
   if(owned){prefs.skin=i;save();chime([440,660]);storeFleet();return}
   if(i===10){calendar();return}
   const diff=prices[i]-balance();
   menu(name,'<div class="model">'+vessel(0,i)+'</div>'+purchase(prices[i]),[
    ...(diff>0?[]:[['Купить за '+prices[i]+' Юки и выбрать',()=>{
     if(balance()<prices[i]||prefs.owned.includes(i))return;
     prefs.owned.push(i);prefs.skin=i;save();chime([392,523,784]);storeFleet();
    },'primary']]),['На верфь',storeFleet]]);
  };
  $('.fleet').append(b);
 });
}
function calendar(message=''){
 const available=today()>prefs.last,slot=prefs.days%7,done=available?slot:slot||7;
 const cards=daily.map((v,i)=>'<div class="'+(i<done?'taken':i===slot&&available?'current':'')+'">День '+(i+1)+'<b>'+(i<done?'✓ ':'')+yuki(v)+'</b></div>').join('');
 const bonus=prefs.owned.includes(10);
 menu('Ежедневный подарок',cash(message)+'<div class="week">'+cards+'</div><div class="special">'+vessel(0,10)+'<span>Северная звезда<br><b>'+(bonus?'Уже на верфи':'Подарок за 7-й день')+'</b></span></div><p class="fine">'+(available?'':'Следующий подарок завтра'+(platform.ready?' по Москве':'')+'. ')+'Пропуски не сбрасывают прогресс. После семи наград цикл начинается заново.</p>',[
 ...(available?[['Забрать '+daily[slot]+' Юки',()=>{
  const day=today();if(day<=prefs.last)return calendar();
  prefs.last=day;prefs.days++;
  if(slot===6&&!bonus)prefs.owned.push(10);
  save();chime([523,659,784,1047]);calendar('Подарок · +'+daily[slot]+' Юки'+(slot===6&&!bonus?' и кораблик!':''));
 },'primary']]:[['На верфь',storeFleet,'primary']]),['Назад',()=>modal.close()]]);
}
$('#yard').onclick=storeFleet;$('#gift').onclick=()=>calendar();
window.addEventListener('focus',badges);

function paper(k){
 return art(wake+'<path fill="#d7efff" d="M47 13 12 61 47 54Z"/><path fill="#fffdf3" d="M51 15Q79 31 86 55L51 49Z"/><path fill="'+(k===2?'#42e5c4':k?'#ff868b':'#ffce61')+'" d="M48 4v12l22-6Z"/><path fill="#9ecde9" d="M4 55 95 54 74 81H24Z"/><path fill="#fff9df" d="M4 55 54 64 74 81H24Z"/><path fill="#fff" d="M95 54 54 64 74 81Z"/>'+symbol(k,50,62,1.05));
}
function cottage(k,on){
 return art(wake+'<path fill="#223955" d="M5 80 13 67 76 63 96 80 84 85H21Z"/><path fill="#398781" d="M5 78 23 64 77 63 96 78Z"/><path fill="#174562" d="M68 71 82 22 96 70Z"/><path fill="#efd5ac" d="M19 72V41L43 17 68 41V72Z"/><path fill="#974a3e" d="M56 19V9h9v21"/><path fill="'+(k===2?'#42e5c4':k?'#fe7981':'#ffbd50')+'" d="M9 43 43 8 78 43 71 48 43 21 16 48Z"/><path fill="'+(on?'#fff596':'#254063')+'" d="M25 51h14v14H25zm24 0h13v21H49Z"/><path stroke="#b87744" d="M32 51v14m-7-7h14"/>'+symbol(k,43,37,.82));
}
let level=0,records=[],historyMoves=[],sound=true,n,grid,ships,docks,positions,audio,timer,won=false;

function save(urgent=true){
 badges();
 storage.save({level,records,sound,prefs,moves:historyMoves},urgent);
}
let musicBus,fxBus,noise,beat=0,nextBeat=0;
function mix(){
 if(!audio)return;
 musicBus.gain.setTargetAtTime(sound?prefs.music/100:0,audio.currentTime,.04);
 fxBus.gain.setTargetAtTime(sound?prefs.fx/100:0,audio.currentTime,.04);
}
function tone(bus,hz,t,len,amp,attack=.03,end=hz,type='sine'){
 const o=audio.createOscillator(),v=audio.createGain();
 o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+len);
 v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(amp,t+attack);v.gain.exponentialRampToValueAtTime(.0001,t+len);
 o.connect(v).connect(bus);o.start(t);o.stop(t+len+.02);
}
function breeze(t,len,amp,hz){
 const o=audio.createBufferSource(),f=audio.createBiquadFilter(),v=audio.createGain();
 o.buffer=noise;o.loop=true;f.type='lowpass';f.frequency.setValueAtTime(hz,t);f.frequency.exponentialRampToValueAtTime(hz*.28,t+len);
 v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(amp,t+len*.28);v.gain.exponentialRampToValueAtTime(.0001,t+len);
 o.connect(f).connect(v).connect(fxBus);o.start(t);o.stop(t+len);
}
function score(){
 if(!audio||audio.state!=='running'||!sound||document.hidden)return;
 const w=document.body.classList.contains('home')?0:Math.floor(level/10);
 const [base,pace,surf,timbre]=[[48,.55,850,0],[50,.5,1080,1],[53,.42,1600,0],[55,.61,580,1],[50,.53,800,0],[45,.46,420,1],[52,.62,680,0],[48,.4,1250,1],[43,.49,1950,1],[55,.65,520,0]][w];
 if(nextBeat<audio.currentTime)nextBeat=audio.currentTime+.02;
 while(nextBeat<audio.currentTime+.3){
  const t=nextBeat,j=beat%8,bar=Math.floor(beat/8)%8;
  const root=base+[0,-5,-3,-7,0,-3,-5,-7][bar];
  const note=n=>440*2**((root+n-69)/12);
  if(!j){
   tone(musicBus,note(-12),t,pace*10,.085,.38);
   tone(musicBus,note(7),t,pace*8,.043,.48);
   breeze(t,pace*10,w===8?.28:.15,surf);
   if([0,1,2,7].includes(w)&&bar===2){
    for(let i=0;i<2;i++){const a=t+i*.56;tone(fxBus,890,a,.31,.014,.1,1480,'triangle');tone(fxBus,1370,a+.16,.39,.013,.04,720)}
   }
   if(w===8&&bar%3===0)breeze(t,3,.44,140);
  }
  const pitch=[[12,19,24,null,26,24,19,null],[19,null,24,26,31,null,26,24],[24,19,null,14,12,null,7,null]][(w+bar)%3][j];
  if(pitch!==null){
   tone(musicBus,note(pitch),t,pace*4,.067,.028,note(pitch),timbre?'triangle':'sine');
   tone(musicBus,note(pitch+12),t+.016,.6,.011);
  }
  beat++;nextBeat+=pace;
 }
}
function beginSound(){
 if(!sound||document.hidden||paused)return;
 try{
  if(!audio){
   audio=new AudioContext();musicBus=audio.createGain();fxBus=audio.createGain();
   musicBus.connect(audio.destination);fxBus.connect(audio.destination);
   noise=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate);
   const a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
   mix();setInterval(score,120);
  }
  if(audio.state==='suspended')audio.resume().then(score).catch(()=>{});
 }catch{}
}
document.addEventListener('pointerdown',beginSound);
document.addEventListener('keydown',beginSound);
function chime(notes){
 if(!sound)return;beginSound();if(!fxBus)return;
 notes.forEach((f,i)=>tone(fxBus,f,audio.currentTime+i*.14,.83,.07));
}
function sliders(){
 return ['music','fx'].map((key,i)=>'<label class="fader">'+(i?'Эффекты и море':'Музыка')+'<output>'+prefs[key]+'%</output><input type="range" min="0" max="100" data-key="'+key+'" value="'+prefs[key]+'"></label>').join('');
}
modal.addEventListener('input',e=>{
 const k=e.target.dataset.key;if(!['music','fx'].includes(k))return;
 prefs[k]=e.target.valueAsNumber;e.target.previousElementSibling.textContent=prefs[k]+'%';mix();save();
});

function volume(){
 $('#sound').innerHTML=icon('M3 9h4l5-5v16l-5-5H3Z '+(sound?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 9l6 6m0-6-6 6'));
 $('#sound').setAttribute('aria-pressed',sound);
}
$('#sound').onclick=()=>{sound=!sound;volume();save();beginSound();mix();if(sound)chime([523,784])};
volume();
let paused=false;
document.addEventListener('contextmenu',e=>e.preventDefault());
function step(p,d){return advance(p,d,n,grid,docks)}
function advance(p,d,n,grid,docks){
 const delta=[-1,-n,n,1][directions.indexOf(d)],next=p.slice();
 // Move the leading boat first. The moon boat holds the gate open for this move.
 const order=p.map((_,i)=>i).sort((a,b)=>delta*(p[b]-p[a]));
 for(const i of order){
  const a=p[i],b=a+delta;
  const blocked=delta===1||delta===-1?'|':'-';
  if(grid[a]===blocked||grid[b]===blocked||grid[b]==='L'&&p[0]!==docks[0])continue;
  if(a>=0&&grid[b]&&grid[b]!=='#'&&Math.abs(a%n-b%n)<=1&&!next.includes(b)) next[i]=b;
 }
 return next;
}
let restoredIsland=-1;
function unlocked(id){
 return Number.isInteger(id)&&id>=0&&id<levels.length&&(id===0||id===restoredIsland||!!records[id]||!!records[id-1]);
}
function start(id,moves=[]){
 if(!unlocked(id))return;
 modal.close();clearTimeout(timer);level=id;historyMoves=moves;
 document.body.classList.remove('home');worldStyle(Math.floor(id/10));
 const [name,rows]=levels[id];n=rows.length;grid=rows.join('');
 $('#number').textContent='Остров '+(id+1)+' из '+levels.length;$('h1').textContent=name;
 board.replaceChildren();board.style.setProperty('--n',n);
 ships=[];docks=[];positions=[];
 for(let i=0;i<grid.length;i++){
  const tile=document.createElement('div');tile.className='cell';
  tile.style.left=(i%n)*100/n+'%';tile.style.top=Math.floor(i/n)*100/n+'%';
  if(grid[i]==='#')tile.innerHTML=rock;
  if('-|'.includes(grid[i]))tile.innerHTML=art('<g transform="rotate('+(grid[i]==='|'?90:0)+' 50 50)"><path d="M5 22H95M5 78H95" stroke="#052e4a" stroke-width="12" stroke-linecap="round"/><path d="M5 19H95M5 75H95" stroke="#9bc5ce" stroke-width="4"/><path d="M18 50H82M32 36 18 50 32 64M68 36 82 50 68 64" fill="none" stroke="#adfff7" stroke-width="6"/></g>');
  board.append(tile);
 }
 for(const c of 'ABC'){
  if(!grid.includes(c))continue;
  docks.push(grid.indexOf(c.toLowerCase()));positions.push(grid.indexOf(c));
  const el=document.createElement('div');el.className='boat';el.innerHTML=vessel(ships.length);board.append(el);ships.push(el);
 }
 for(const d of moves)positions=step(positions,d);
 draw();if(won)victory();
}
function draw(){
 won=positions.every((x,i)=>x===docks[i]);
 prize=0;
 if(won){const old=earnings();records[level]=Math.min(records[level]||Infinity,historyMoves.length);prize=earnings()-old;attempted=false;if(prize)completed++;}
 $('#moves').textContent='Ходы: '+historyMoves.length;
 $('#best').textContent='Рекорд: '+(records[level]||'—');
 $('#undo').disabled=!historyMoves.length;
 for(let k=0;k<ships.length;k++){
  const delivered=positions[k]===docks[k],b=delivered?docks[k]:positions[k],tile=board.children[docks[k]];
  tile.classList.toggle('lit',delivered);tile.innerHTML=cottage(k,delivered);
  tile.style.opacity=!delivered&&positions.includes(docks[k])?.42:1;
  ships[k].style.transform='translate('+100*(b%n)+'%,'+100*Math.floor(b/n)+'%)';
  ships[k].classList.toggle('moored',delivered);
 }
 const lock=grid.indexOf('L');
 if(lock>=0)board.children[lock].innerHTML=positions[0]===docks[0]?art('<path d="M10 24H30M70 24H90M10 76H30M70 76H90" stroke="#6fffdc" stroke-width="9"/><path d="M29 50 44 65 72 35" fill="none" stroke="#6fffdc" stroke-width="9"/>'):art('<path d="M3 32H97M3 68H97" stroke="#4b2f3d" stroke-width="13"/><path d="M3 29H97M3 65H97" stroke="#eba158" stroke-width="6"/><path d="M34 46V30a16 16 0 0 1 32 0v16" fill="none" stroke="#ffe394" stroke-width="8"/><rect x="22" y="36" width="56" height="48" rx="8" fill="#ffbf52"/>'+symbol(0,50,59,1.35));
 $('#keys .guide')?.classList.remove('guide');
 const count=positions.filter((x,i)=>x===docks[i]).length;
 $('#number').textContent='Остров '+(level+1)+' / 100 · '+count+' из '+ships.length;
 $('#hint').textContent=won?'Почта доставлена!':lock>=0?(positions[0]===docks[0]?'Ворота открыты на этот ход':'Луна у дома открывает ворота'):count?'Удержи лодки у домов одновременно':level===0?'Поставь обе лодки у своих домов одновременно':/[-|]/.test(grid)?'В проливе двигайся вдоль стрелок':'Все лодки должны быть дома одновременно';
 save(won||!historyMoves.length);
}
function play(d){
 if(paused||modal.open||won)return;
 const next=step(positions,d);
 if(next.every((x,i)=>x===positions[i])){
  $('#hint').textContent='Путь закрыт. Смени направление ветра';chime([196]);return;
 }
 const hit=next.some((x,i)=>x===docks[i]&&positions[i]!==x);
 historyMoves.push(d);positions=next;draw();if(sound&&fxBus)breeze(audio.currentTime,.51,.21,1320);
 chime(won?[523,659,784,1047]:hit?[659,988]:[330,392,440,494].slice(directions.indexOf(d),directions.indexOf(d)+1));
 if(won)timer=setTimeout(victory,700);
}
function undo(){
 if(paused||!historyMoves.length)return;
 clearTimeout(timer);modal.close();historyMoves.pop();
 positions=historyMoves.reduce(step,ships.map((_,i)=>grid.indexOf('ABC'[i])));
 draw();chime([330]);
}
$('#undo').onclick=undo;$('#reset').onclick=()=>start(level);
directions.forEach((d,i)=>{
 const b=document.createElement('button');b.innerHTML=icon('M4 12h16m-7-7 7 7-7 7');
 b.firstChild.style.transform='rotate('+[180,-90,90,0][i]+'deg)';
 b.setAttribute('aria-label',['Влево','Вверх','Вниз','Вправо'][i]);b.onclick=()=>play(d);$('#keys').append(b);
});
let pointer;
board.onpointerdown=e=>{if(e.isPrimary){pointer=e;board.setPointerCapture(e.pointerId)}};
board.onpointerup=e=>{
 if(!pointer||e.pointerId!==pointer.pointerId)return;
 const x=e.clientX-pointer.clientX,y=e.clientY-pointer.clientY;pointer=null;
 if(Math.max(Math.abs(x),Math.abs(y))>16)play(Math.abs(x)>Math.abs(y)?x>0?'Right':'Left':y>0?'Down':'Up');
};
board.onpointercancel=()=>pointer=null;
document.addEventListener('keydown',e=>{
 if(paused||e.altKey||e.metaKey||e.ctrlKey||e.repeat)return;
 if(modal.open||document.body.classList.contains('home'))return;
 if(e.key==='Escape'){e.preventDefault();leave();return;}
 if(e.code==='KeyZ')undo();
 if(e.code==='KeyR')start(level);
 if(e.key.startsWith('Arrow')){e.preventDefault();play(e.key.slice(5))}
});
function menu(title,info,buttons){
 modal.close();modal.innerHTML='<small>WindMail</small><h2 id="heading">'+title+'</h2>'+info;
 for(const [label,action,style=''] of buttons){
  const b=document.createElement('button');b.innerHTML=label;b.className=style;b.onclick=action;modal.append(b);
 }
 if(!document.body.classList.contains('home')&&!buttons.some(([label])=>label.includes('лавное меню'))){
  const button=document.createElement('button');
  button.textContent='В главное меню';button.onclick=()=>{demo=null;home()};
  modal.append(button);
 }
 modal.showModal();
}
function victory(){
 const last=level===levels.length-1;
 menu(last?'Финиш маршрута!':'Письма доставлены!','<p>Ходы: '+historyMoves.length+'　·　Рекорд: '+records[level]+'</p><p>'+(records[level]===par[level]?'★ Идеальный рекорд':'Минимум ходов — '+par[level])+'</p>'+cash(prize?'Награда · +'+prize+' Юки':''),[
 [last?'Выбрать остров':'Следующий остров →',last?()=>map():nextIsland,'primary'],['Сыграть ещё раз',()=>start(level)],['Отменить ход',undo],['Главное меню',home]]);
 offerReward();
}
function map(page=Math.floor(level/10)){
 clearTimeout(timer);
 const count=records.filter(Boolean).length;
 menu(chapters[page],'<div class="preview view"></div><div class="pager"><button aria-label="Назад">‹</button><span>Архипелаг '+(page+1)+' / 10</span><button aria-label="Вперёд">›</button></div><div class="islands"></div><p>Пройдено '+count+' из 100 · ★ идеальный маршрут<br>Пройди остров, чтобы открыть следующий.</p>',[['Карта миров',gallery],['Вернуться',()=>modal.close()]]);
 scenery($('.preview'),page);
 const arrows=modal.querySelectorAll('.pager button');
 arrows[0].onclick=()=>map((page+9)%10);arrows[1].onclick=()=>map((page+1)%10);
 for(let i=page*10;i<page*10+10;i++){
  const b=document.createElement('button');
  b.innerHTML=(i+1)+'<span>'+(records[i]?(records[i]===par[i]?'★':'✓'):'')+'</span>';
  b.title=levels[i][0]+' · минимум ходов '+par[i];
  if(level===i)b.className='current';
  if(!unlocked(i)){
   b.disabled=true;b.title='Сначала пройди остров '+i;
   b.setAttribute('aria-label','Остров '+(i+1)+'. '+b.title);
   b.lastElementChild.textContent='🔒';
  }
  b.onclick=()=>{
   if(!i&&!prefs.trained&&!level&&!historyMoves.length&&!records.some(Boolean))return training(true);
   if(i!==level&&historyMoves.length&&!won){
    menu('Сменить остров?','<p>Текущий маршрут начнётся заново. Рекорды и награды сохранятся.</p>',[
    ['Остаться',()=>map(page),'primary'],['Сменить остров',()=>start(i)]]);
   }else start(i,i===level&&!won?historyMoves:[]);
  };
  $('.islands').append(b);
 }
}
$('#map').onclick=gallery;
$('#tip').innerHTML=icon('M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4');
function suggest(){
 const code=p=>p[0]+64*p[1]+4096*(p[2]||0);
 const queue=[positions],first=[null],seen=new Set([code(positions)]);
 for(let i=0;i<queue.length;i++)for(const d of directions){
  const next=step(queue[i],d),key=code(next);
  if(seen.has(key))continue;
  if(next.every((x,i)=>x===docks[i]))return first[i]||d;
  seen.add(key);queue.push(next);first.push(first[i]||d);
 }
}
$('#tip').onclick=()=>{
 if(won)return;
 const i=directions.indexOf(suggest());
 $('#keys .guide')?.classList.remove('guide');
 if(i>=0)$('#keys').children[i].classList.add('guide');
 $('#hint').textContent=i<0?'Тупик. Отмени ход или начни заново':'Следующий ход — '+['влево','вверх','вниз','вправо'][i];
};
$('#help').onclick=()=>{
 clearTimeout(timer);
 menu('Почта попутного ветра','<p>Зажги все окна одновременно. Подведи каждую лодку к дому с тем же знаком. Лодка у дома всё ещё движется с ветром!</p><p>Проведи по воде или нажми стрелку. Ветер двигает весь флот на одну клетку. Скала, берег или другая лодка могут задержать одну из них.</p><p>В проливах двигайся вдоль стрелок. Войти в ворота можно, если в начале хода лодка с луной стоит у своего дома. Выйти можно всегда. Лампочка подскажет следующий ход.</p><p>Z — отменить ход · R — начать заново</p>',[['Пройти обучение',()=>training(false),'primary'],['Понятно',()=>modal.close()]]);
};
modal.addEventListener('cancel',e=>{if(paused){e.preventDefault();return}if(won&&!document.body.classList.contains('home')){e.preventDefault();home()}});
modal.addEventListener('close',()=>{if(won&&!modal.open&&!document.body.classList.contains('home'))victory()});
const colors=[['#148c9a','#064364'],['#b36164','#482d60'],['#009e98','#034569'],['#4a95c0','#183e68'],['#a96396','#37366e'],['#9b4441','#331a46'],['#098975','#093056'],['#937042','#442238'],['#48677d','#0d263d'],['#823b9d','#191751']];
function scenery(el,w){
 const row=(w-1)%3;
 if(el.dataset.scene!==undefined)el.classList.remove('scene'+el.dataset.scene);el.dataset.scene=Math.ceil(w/3);el.classList.add('scene'+el.dataset.scene);
 el.style.setProperty('--pos',w?[.8,50,99.2][row]+'%':'50%');
 el.style.setProperty('--zoom',w?'306%':'100%');
 el.style.setProperty('--focus',([4,0,100,0,0,100,0,0,0,0][w])+'%');
}
function worldStyle(w){
 scenery(document.body,w);
 board.style.setProperty('--shallow',colors[w][0]);
 board.style.setProperty('--deep',colors[w][1]);
 $('#location').textContent=chapters[w];
}
function home(){
 storage.flush();badges();
 clearTimeout(timer);document.body.classList.add('home');modal.close();worldStyle(0);
 const complete=won;
 const next=complete&&level<99?level+1:level;
 const played=historyMoves.length||records.some(Boolean)||level;
 $('#resume').innerHTML=icon('M6 4 20 12 6 20Z')+'<span>'+(won&&level===99?'Выбрать мир':played?'Продолжить':'Начать игру')+'<b>'+chapters[Math.floor(next/10)]+' · '+(next+1)+'/100</b></span>';
 $('#resume').onclick=launchGame;
}
function gallery(){
 clearTimeout(timer);
 menu('Карта миров','<div class="gallery"></div>',[['Вернуться',()=>modal.close()]]);
 chapters.forEach((name,i)=>{
  const b=document.createElement('button'),a=i*10;
  b.innerHTML='<div class="view"></div><i>'+records.slice(a,a+10).filter(Boolean).length+' / 10</i><strong>'+name+'<em>Острова '+(a+1)+'–'+(a+10)+'</em></strong>';
  scenery(b.firstChild,i);b.onclick=()=>map(i);$('.gallery').append(b);
 });
}
$('#worlds').onclick=gallery;
$('#worlds').insertAdjacentHTML('afterbegin',icon('M2 5 9 2 15 5 22 2V19L15 22 9 19 2 22ZM9 2V19M15 5V22'));
$('#awards').insertAdjacentHTML('afterbegin',$('nav svg').outerHTML);
$('#awards').onclick=()=>{
 const count=records.filter(Boolean).length,stars=records.filter((x,i)=>x===par[i]).length;
 const seas=chapters.filter((_,i)=>records.slice(i*10,i*10+10).filter(Boolean).length===10).length;
 const goals=[['Первое письмо','Пройди один остров',count,1],['Точный курс','Пройди 10 островов за минимум ходов',stars,10],['Капитан','Заверши целый мир',seas,1],['Полпути','Пройди 50 островов',count,50],['Покоритель морей','Заверши все миры',seas,10],['Попутный ветер','Собери все звёзды',stars,100]];
 menu('Достижения',goals.map(([title,text,value,total])=>'<div class="award '+(value>=total?'unlocked':'')+'"><span>'+(value>=total?'★':'☆')+'</span><div><b>'+title+'</b>'+text+' · '+Math.min(value,total)+'/'+total+'</div></div>').join(''),[['Назад',()=>modal.close()]]);
};
$('#settings').innerHTML=icon('M3 6H8M12 6H21M3 18H14M18 18H21M8 6a2 2 0 1 1 4 0 2 2 0 1 1-4 0M14 18a2 2 0 1 1 4 0 2 2 0 1 1-4 0');
$('#rules').innerHTML=$('#help').innerHTML;
$('#rules').onclick=$('#help').onclick;
let demo=null;
const lessons=[
 ['Первое письмо',['...','A.a','...'],['Right','Right'],['Нажми → или проведи вправо по воде.','Ещё раз → к домику с луной.']],
 ['Ветер для всех',['A.B.','....','a...','#.b.'],['Down','Down','Down'],['Подуй вниз. Обе лодки пойдут вместе.','Ещё раз ↓. Луна окажется у дома.','Теперь ↓. Скала удержит луну у дома.']],
 ['Лунные ворота',['Aa#.','B.Lb','....','....'],['Right','Right','Right'],['Нажми →. Луна у дома откроет ворота.','Нажми → и пройди через ворота.','Доставь звезду. Оба окна должны гореть одновременно.']]
];
function training(first=false){
 const exit=()=>{demo=null;modal.close();prefs.trained=true;save();if(first)start(0)};
 const show=i=>{
  const [title,rows,route,tips]=lessons[i],size=rows.length,sea=rows.join('');
  const fleet=[...'AB'].filter(x=>sea.includes(x)),targets=fleet.map(x=>sea.indexOf(x.toLowerCase()));
  let boats=fleet.map(x=>sea.indexOf(x)),turn=0;
  demo={move};
  menu(title,'<div class="practice"><div class="bay"></div><div><p role="status" id="coach"></p><div class="arrows"></div></div></div>',[['Главное меню',()=>{demo=null;home()}],[first?'Пропустить обучение':'Вернуться',exit]]);
  $('dialog small').textContent='Обучение · '+(i+1)+' / 3';
  const bay=$('.bay'),arrows=$('.arrows');
  bay.style.setProperty('--n',size);
  const items=[];
  function place(type,j){
   const el=document.createElement('div');el.className=type;bay.append(el);
   el.style.transform='translate('+100*(j%size)+'%,'+100*Math.floor(j/size)+'%)';return el;
  }
  for(let j=0;j<sea.length;j++){
   const el=place('cell',j);if(sea[j]==='#')el.innerHTML=rock;
  }
  boats.forEach((v,k)=>{const el=place('boat',v);el.innerHTML=vessel(k);items.push(el)});
  directions.forEach((d,j)=>{
   const b=$('#keys').children[j].cloneNode(true);b.onclick=()=>move(d);arrows.append(b);
  });
  let origin;
  bay.onpointerdown=e=>{origin=e;bay.setPointerCapture(e.pointerId)};
  bay.onpointerup=e=>{
   if(!origin)return;
   const x=e.clientX-origin.clientX,y=e.clientY-origin.clientY;origin=null;
   if(Math.max(Math.abs(x),Math.abs(y))>14)move(Math.abs(x)>Math.abs(y)?x>0?'Right':'Left':y>0?'Down':'Up');
  };
  function render(){
   const gate=sea.indexOf('L');
   if(gate>=0)bay.children[gate].innerHTML=boats[0]===targets[0]?'✓':art('<rect x="14" y="25" width="72" height="60" rx="10" fill="#ffb844"/><path d="M32 30V22a18 18 0 0 1 36 0v8" stroke="#fff1a7" stroke-width="8" fill="none"/>'+symbol(0,50,53,1.5));
   boats.forEach((v,k)=>{
    const at=v===targets[k],cell=bay.children[targets[k]];
    cell.innerHTML=cottage(k,at);cell.classList.toggle('lit',at);items[k].classList.toggle('moored',at);
    items[k].style.transform='translate('+100*(v%size)+'%,'+100*Math.floor(v/size)+'%)';
   });
   const done=turn===route.length;
   $('#coach').textContent=done?['Окно загорелось! Письмо доставлено.','Обе лодки дома. Скалы помогают удерживать их на месте.','Все окна горят! Теперь попробуй без подсказок.'][i]:tips[turn];
   Array.from(arrows.children).forEach((b,j)=>b.classList.toggle('guide',directions[j]===route[turn]));
   if(done){
    const b=document.createElement('button');b.className='primary';b.textContent=i<2?'Дальше →':first?'Начать игру':'Готово';
    b.onclick=()=>i<2?show(i+1):exit();arrows.replaceChildren(b);b.focus();
    modal.lastElementChild.hidden=i===2;
   }
  }
  function move(d){
   if(turn===route.length||!modal.open)return;
   if(d!==route[turn]){$('#coach').textContent='Попробуй подсвеченную стрелку. '+tips[turn];return}
   boats=advance(boats,d,size,sea,targets);turn++;render();chime(turn===route.length?[523,659,784]:[440]);
  }
  render();
 };
 show(0);
}
document.addEventListener('keydown',e=>{
 if(!paused&&demo&&modal.open&&e.key.startsWith('Arrow')&&!e.repeat){e.preventDefault();demo.move(e.key.slice(5))}
});
modal.addEventListener('close',()=>{if(!modal.open)demo=null});
function launchGame(){
 const seen=prefs.trained;
 if(!seen&&!level&&!historyMoves.length&&!records.some(Boolean))training(true);
 else if(won&&level===99)gallery();else start(won?level+1:level,won?[]:historyMoves);
}
function settings(){
 menu('Настройки',sliders()+'<p class="fine">'+storage.status()+'</p>',[
 ['Помощь и данные',about],
 ['Звук · '+(sound?'включён':'выключен'),()=>{$('#sound').click();settings()}],
 ['Анимация · '+(document.body.classList.contains('still')?'выключена':'включена'),()=>{
 prefs.still=document.body.classList.toggle('still');save();settings();
 }],['Готово',()=>modal.close(),'primary']]);
}
$('#settings').onclick=settings;

function leave(){
 if(won||!historyMoves.length)return home();
 menu('В главное меню?','<p>Ты сможешь продолжить с этого хода.</p>',[
 ['Продолжить игру',()=>modal.close(),'primary'],['В главное меню',home]]);
}
$('.brand').onclick=leave;
async function boot(){
 await platform.init();launchUI.step();
 const data=await storage.load();
 if(data){
  ({level,records,sound,prefs,moves:historyMoves}=data);restoredIsland=level;
  document.body.classList.toggle('still',!!prefs.still);
  volume();
 }
if(historyMoves.length){
 const rows=levels[level][1];n=rows.length;grid=rows.join('');
 const fleet=[...'ABC'].filter(c=>grid.includes(c));
 docks=fleet.map(c=>grid.indexOf(c.toLowerCase()));
 positions=historyMoves.reduce(step,fleet.map(c=>grid.indexOf(c)));
 won=positions.every((p,i)=>p===docks[i]);
}
home();

 launchUI.done();
 syncPause();
}
function about(){
 menu('Помощь и данные','<p>WindMail 0.7.0 · YUKI Technologies</p><p>При запуске через VK сервер проверяет подписанные параметры запуска. ID игрока разделяет сохранения на устройстве. Рекорды, покупки, настройки, подарки и маршрут сохраняются на устройстве и синхронизируются через VK Storage. В гостевом режиме используется только это устройство.</p><p><a href="https://vk.ru/id369691311" target="_blank" rel="noopener noreferrer">Связаться с разработчиком в VK</a></p>',[
 ['Удалить прогресс',confirmErase],['Назад',settings,'primary']]);
}
function confirmErase(){
 menu('Удалить прогресс?','<p>Исчезнут все рекорды, кораблики, Юки и награды '+(platform.ready?'в VK и на этом устройстве':'в этом браузере')+'. Закрой игру на других устройствах, чтобы старые данные не вернулись. Отменить удаление нельзя.</p>',[
 ['Оставить всё',about,'primary'],['Удалить безвозвратно',async()=>{
  modal.inert=true;
  try{await storage.erase();location.reload()}
  catch{modal.inert=false;menu('Не удалось завершить удаление','<p>Проверь соединение и доступ браузера к хранилищу.</p>',[['Повторить',confirmErase],['Назад',settings]])}
 }]]);
}

