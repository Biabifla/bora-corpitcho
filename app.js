(function () {
'use strict';
const KEY='bora-corpitcho-v1', $=s=>document.querySelector(s), app=$('#app'), sheet=$('#sheet');
const EER_SOURCE='https://www.ncbi.nlm.nih.gov/books/NBK591034/';
const TACO='https://nepa.unicamp.br/wp-content/uploads/sites/27/2023/10/taco_4_edicao_ampliada_e_revisada.pdf', MET='https://pacompendium.com/wp-content/uploads/2025/02/1_2024-adult-compendium_1_2024.pdf', BMI='https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html';
const avNames=['Aeróbica','Atleta','Diva do ritmo','Óculos neon','Gatinha fitness','DJ retrô','Rainha do lilás','Estrelinha'];
const types={water:'Água',meals:'Alimentação',workouts:'Treino',sleep:'Sono'};
const foods=[
 ['Banana-prata crua',98,1.3,'Frutas',70],['Maçã Fuji com casca',56,.3,'Frutas',130],['Mamão Formosa cru',45,.8,'Frutas',150],
 ['Ovo cozido (sem casca)',146,13.3,'Proteínas',1,'unidade(s)','ovo ovos'],['Peito de frango sem pele grelhado',159,32,'Proteínas',100],['Feijão carioca cozido',76,4.8,'Leguminosas',1,'concha(s)'],
 ['Arroz branco cozido',128,2.5,'Cereais',1,'xícara(s)','arroz polido'],['Arroz integral cozido',124,2.6,'Cereais',1,'xícara(s)'],
 ['Aveia em flocos',394,13.9,'Cereais',30],['Iogurte natural',51,4.1,'Laticínios',170],['Batata-doce cozida',77,.6,'Raízes',100],
 ['Pão francês',300,8,'Cereais',1,'unidade(s)','pao branco'],['Melancia crua',33,.9,'Frutas',150],['Melão cru',29,.7,'Frutas',150],
 // Additional foods: null means no fixed reference for this preparation/brand.
 ['Ovo mexido sem óleo',146,12.2,'Proteínas',1,'unidade(s)','ovos mexidos'],['Ovo frito',240,15.6,'Proteínas',1,'unidade(s)','ovos fritos'],['Omelete de legumes e óleo',129,8.39,'Proteínas',1,'porção(ões)','ovo ovos omelete'],
 ['Pão de forma branco',256,10.1,'Pães',1,'fatia(s)','pão branco pão de forma'],['Pão de forma integral',253,9.4,'Pães',1,'fatia(s)','pão integral'],['Torrada de pão francês',377,10.5,'Pães',1,'fatia(s)','torrada pão torrado'],['Torrada integral com margarina',448,9.75,'Pães',1,'unidade(s)','torrada pão integral'],
 ['Wrap / Rap10',null,null,'Pães',1,'unidade(s)','rap 10 wrap tortilla'],['Pão de queijo assado',363,5.1,'Pães',1,'unidade(s)','pao de queijo'],['Tapioca sem recheio e sem manteiga',289,.36,'Cereais',1,'porção(ões)','tapioca beiju'],
 ['Batata inglesa cozida',52,1.2,'Raízes',100,'g','batata'],['Batata inglesa assada sem óleo',89,2.52,'Raízes',100,'g','batata assada'],['Batata-doce assada',null,null,'Raízes',100,'g','batata doce'],
 ['Queijo muçarela',330,22.6,'Laticínios',1,'fatia(s)','queijo mussarela mozzarella mozarela'],['Queijo minas frescal',264,17.4,'Laticínios',1,'fatia(s)','queijo minas queijo branco'],['Ricota',140,12.6,'Laticínios',30,'g','queijo ricota queijo branco'],['Queijo prato',360,22.7,'Laticínios',30,'g','queijo'],['Requeijão',257,9.6,'Laticínios',15,'g','requeijao'],
 ['Iogurte natural desnatado',41,3.8,'Laticínios',1,'porção(ões)','iogurte'],['Iogurte integral (média de sabores)',75,null,'Laticínios',1,'porção(ões)','iogurte'],['Leite integral UHT',65,2.35,'Laticínios',200,'mL','leite'],['Leite desnatado',37,null,'Laticínios',200,'mL','leite'],
 ['Café sem açúcar (infusão 10%)',9,.7,'Bebidas',1,'xícara(s)','cafe café preto'],['Café com leite',null,null,'Bebidas',1,'xícara(s)','cafe leite'],['Chá sem açúcar',2,0,'Bebidas',1,'xícara(s)','cha'],['Suco de fruta (receita variável)',null,null,'Bebidas',200,'mL','suco'],['Água com gás sem aromatizante',0,0,'Bebidas',250,'mL','agua com gas'],['Vitamina de frutas',null,null,'Bebidas',200,'mL','vitamina shake'],
 ['Banana-nanica crua',92,1.4,'Frutas',80,'g','banana'],['Abacaxi cru',48,.9,'Frutas',100,'g','abacaxi'],['Abacate cru',96,1.2,'Frutas',100,'g','abacate'],['Laranja-pera crua',37,1,'Frutas',130,'g','laranja'],['Kiwi cru',51,1.3,'Frutas',75,'g','kiwi'],['Morango cru',30,.9,'Frutas',100,'g','morango'],['Manga Palmer crua',72,.4,'Frutas',100,'g','manga'],['Uva Itália crua',53,.7,'Frutas',100,'g','uva uvas'],
 ['Cenoura crua',34,1.3,'Legumes',50,'g','cenoura'],['Cenoura cozida',30,.8,'Legumes',50,'g','cenoura'],['Tomate cru com sementes',15,1.1,'Legumes',1,'unidade(s)','tomate'],['Alface crespa crua',11,1.3,'Verduras',30,'g','alface'],['Abobrinha italiana cozida',15,1.1,'Legumes',80,'g','abobrinha'],['Brócolis cozido',25,2.1,'Legumes',80,'g','brocolis'],
 ['Bife de patinho grelhado sem gordura',219,35.9,'Proteínas',1,'bife(s)','carne bovina vaca boi bife'],['Carne moída (acém cozido)',212,26.7,'Proteínas',100,'g','carne moida'],['Frango desfiado (peito cozido sem pele)',163,31.5,'Proteínas',100,'g','frango'],['Atum em conserva em óleo',166,26.2,'Proteínas',1,'porção(ões)','atum'],['Tilápia grelhada com óleo',114,17.9,'Proteínas',1,'porção(ões)','peixe tilapia'],
 ['Macarrão de trigo cozido sem óleo',101,null,'Cereais',100,'g','massa macarrao espaguete spaghetti parafuso fusilli penne'],['Arroz primavera',null,null,'Pratos',1,'porção(ões)','arroz legumes ovo'],['Feijão preto cozido',77,4.5,'Leguminosas',1,'concha(s)','feijao'],
 ['Salada de frutas sem açúcar (laranja, banana, maçã e mamão)',65,.76,'Frutas',1,'xícara(s)','salada fruta frutas salada mista','TBCA'],
 ['Pera Williams crua',53,.6,'Frutas',1,'unidade(s)','pera pêra'],['Tangerina Poncã crua',38,.8,'Frutas',1,'unidade(s)','mexerica ponkan tangerina'],['Goiaba vermelha crua',54,1.1,'Frutas',1,'unidade(s)','goiaba'],['Pêssego Aurora cru',36,.8,'Frutas',1,'unidade(s)','pessego'],['Maracujá cru',68,2,'Frutas',100,'g'],['Uva Rubi crua',49,.6,'Frutas',100,'g','uva uvas'],['Manga Haden crua',64,.4,'Frutas',100,'g'],['Manga Tommy Atkins crua',51,.9,'Frutas',100,'g'],
 ['Beterraba cozida',32,1.3,'Legumes',1,'colher(es) de sopa'],['Beterraba crua',49,1.9,'Legumes',50,'g'],['Pepino cru',10,.9,'Legumes',50,'g'],['Repolho branco cru',17,.9,'Verduras',50,'g'],['Repolho roxo cru',31,1.9,'Verduras',50,'g'],['Couve manteiga crua',27,2.9,'Verduras',30,'g'],['Couve manteiga refogada',90,1.7,'Verduras',1,'colher(es) de sopa'],['Rúcula crua',13,1.8,'Verduras',30,'g'],['Couve-flor crua',23,1.9,'Legumes',80,'g'],['Salada de legumes cozida no vapor',35,2,'Legumes',1,'porção(ões)'],
 ['Peito de frango com pele assado',212,33.4,'Proteínas',1,'porção(ões)'],['Sardinha assada',164,32.2,'Proteínas',100,'g'],['Sardinha em conserva em óleo',285,15.9,'Proteínas',1,'porção(ões)'],['Clara de ovo cozida',59,13.4,'Proteínas',1,'unidade(s)'],['Gema de ovo cozida',353,15.9,'Proteínas',1,'unidade(s)'],
 ['Macarrão integral cozido',123,4.9,'Cereais',1,'porção(ões)','massa macarrao','TBCA'],['Macarrão à bolonhesa',120,4.9,'Pratos',1,'porção(ões)','massa macarrao molho carne'],
 ['Queijo parmesão',453,35.6,'Laticínios',1,'colher(es) de sopa'],['Iogurte sabor morango',70,2.7,'Laticínios',1,'porção(ões)'],['Iogurte sabor pêssego',68,2.5,'Laticínios',1,'porção(ões)'],['Creme de leite',221,1.5,'Laticínios',1,'colher(es) de sopa'],
 ['Azeite de oliva extravirgem',884,null,'Temperos',1,'colher(es) de sopa'],['Óleo de soja',884,null,'Temperos',1,'colher(es) de sopa'],['Manteiga com sal',726,.4,'Temperos',1,'colher(es) de chá'],['Manteiga sem sal',758,.4,'Temperos',1,'colher(es) de chá'],
 ['Suco de laranja-pera natural',33,.7,'Bebidas',1,'copo(s)'],['Amendoim cru',544,27.2,'Oleaginosas',1,'colher(es) de sopa'],
 ['Ovo mexido com legumes e óleo (receita de referência)',132,9.63,'Proteínas',1,'porção(ões)','ovo mexido cebola tomate','TBCA'],
 ['Sorvete de chocolate (conforme rótulo)',null,null,'Sobremesas',1,'bola(s)','sorvete chocolate gelado'],
 ['Sorvete de creme (conforme rótulo)',null,null,'Sobremesas',1,'bola(s)','sorvete baunilha'],
 ['Gelatina preparada com água e açúcar',59,1.25,'Sobremesas',1,'potinho(s)','gelatina'],
 ['Gelatina colorida com creme',null,null,'Sobremesas',1,'potinho(s)','gelatina mosaico colorida festa'],
 ['Bolo de chocolate com cobertura caseiro',411,6.57,'Sobremesas',1,'fatia(s)','bolo chocolate festa aniversário'],
 ['Torta de creme com creme de avelã (receita variável)',null,null,'Sobremesas',1,'fatia(s)','nutella torta creme avela'],
 ['Chocolate ao leite',535,7.22,'Sobremesas',1,'pedaço(s)','chocolate'],
 ['Pudim de leite com calda',220,6.02,'Sobremesas',1,'fatia(s)','pudim'],
 ['Panetone de frutas caseiro',391,8.24,'Festas',1,'fatia(s)','panetone natal'],
 ['Chocotone (conforme rótulo)',null,null,'Festas',1,'fatia(s)','panetone chocolate natal'],
 ['Salpicão (receita variável)',null,null,'Festas',1,'pratinho(s)','salpicao natal'],
 ['Farofa de festa (receita variável)',null,null,'Festas',1,'colher(es) de servir','farofa natal'],
 ['Pernil assado (receita variável)',null,null,'Festas',1,'fatia(s)','pernil churrasco natal'],
 ['Pizza de muçarela (conforme receita ou rótulo)',null,null,'Lanches',1,'fatia(s)','pizza mussarela mozzarella'],
 ['Hambúrguer (receita variável)',null,null,'Lanches',1,'unidade(s)','hamburguer lanche'],
 ['Brigadeiro (receita variável)',null,null,'Sobremesas',1,'unidade(s)','brigadeiro doce festa'],
 ['Whey protein (conforme rótulo)',null,null,'Suplementos',1,'medidor(es)','whey way proteína suplemento shake'],
 ['Proteína vegetal em pó (conforme rótulo)',null,null,'Suplementos',1,'medidor(es)','proteina vegetal suplemento'],
 ['Cebola branca crua',41,1.76,'Legumes',1,'colher(es) de sopa','cebola branca picada','TBCA'],
 ['Cebola roxa crua',34,1.31,'Legumes',1,'colher(es) de sopa','cebola roxa picada','TBCA'],
 ['Cebolinha crua',20,1.9,'Verduras',10,'g','cebolinha cheiro verde'],
 // v0.1.10: append only; foodIndex is persisted in existing meals.
 ["Farinha de aveia (seca)",342,15.2,"Cereais",30,"g","aveia farinha","Rótulo de referência"],
 ["Extrato de soja em pó (seco)",430,43,"Leguminosas",30,"g","leite soja em po extrato","Rótulo de referência"],
 ["Linhaça integral moída",495,14.1,"Oleaginosas",10,"g","farinha de linhaça marrom dourada semente","TACO (semente inteira)"],
 ["Amendoim torrado sem sal",580,26.7,"Oleaginosas",15,"g","amendoim triturado","Rótulo de referência"],
 ["Mix de aveia, soja, linhaça e amendoim (seco)",416.3,27.4,"Pratos",50,"g","farinha láctea caseira farinha lactea mingau mix","Receita calculada"],
 ["Cuscuz de milho cozido com sal",113,2.2,"Cereais",100,"g","cuscuz flocao milho"],
 ["Mandioca cozida",125,0.6,"Raízes",100,"g","aipim macaxeira"],
 ["Leite em pó integral",497,25.4,"Laticínios",20,"g","leite po integral"],
 ["Leite em pó desnatado",362,34.7,"Laticínios",20,"g","leite po desnatado"],
 ["Pão branco torrado sem manteiga (peso antes de torrar)",256,10.1,"Pães",1,"fatia(s)","pullman pão de forma branco torrada pão torrado","TBCA (pão branco antes de torrar)"],
 ["Bacon defumado frito",690,27.3,"Proteínas",15,"g","bacon toucinho","TBCA"],
 ["Queijo minas meia cura",321,21.2,"Laticínios",30,"g","queijo branco minas"],
 ["Macarrão de trigo seco (cru)",371,10,"Cereais",80,"g","espaguete spaghetti parafuso fusilli penne macarrao massa seco"],
 ["Macarrão com ovos cozido sem óleo",166,4.73,"Cereais",100,"g","espaguete parafuso fusilli penne massas macarrao com ovos","TBCA"],
 ["Nhoque de batata cozido",181,5.9,"Cereais",100,"g","nhoque gnocchi"],
 ["Molho de tomate industrializado",38,1.4,"Temperos",60,"g","molho tomate pronto"],
 ["Extrato de tomate",61,2.4,"Temperos",20,"g","extrato tomate"],
 ["Purê de tomate",28,1.4,"Temperos",60,"g","pure tomate passata"],
 ["Batata inglesa frita em óleo",267,5,"Raízes",100,"g","batata fritas frita french fries"],
 ["Batata pré-frita preparada na air fryer (conforme rótulo)",null,null,"Raízes",100,"g","batata frita fritas airfryer congelada"],
 ["Mamão papaia cru",40,0.5,"Frutas",150,"g","mamao papaya"],
 ["Mexerica rio crua",37,0.7,"Frutas",100,"g","mexericas tangerina"],
 ["Mexerica murcote crua",58,0.9,"Frutas",100,"g","mexericas tangerina"],
 ["Goiaba branca crua com casca",52,0.9,"Frutas",100,"g","goiabas goiaba"],
 ["Maçã argentina crua com casca",63,0.2,"Frutas",130,"g","maçãs maca vermelha"],
 ["Suco de tangerina poncã natural",36,0.5,"Bebidas",200,"g","suco mexerica"],
 ["Suco de limão cravo puro",14,0.3,"Bebidas",30,"g","limão limonada concentrado sem diluir"],
 ["Suco de uva concentrado envasado",58,null,"Bebidas",100,"g","suco uva concentrado"],
 ["Polpa de manga congelada",48,0.4,"Frutas",100,"g","polpa manga suco de manga"],
 ["Polpa de maracujá congelada",39,0.8,"Frutas",100,"g","polpa maracuja suco maracuja"],
 ["Polpa de graviola congelada",38,0.6,"Frutas",100,"g","polpa graviola"],
 ["Polpa de fruta (marca/sabor conforme rótulo)",null,null,"Frutas",100,"g","polpa goiaba morango acerola uva abacaxi suco polpa congelada"],
 ["Suco de fruta ou polpa preparado (receita variável)",null,null,"Bebidas",200,"mL","suco natural fruta polpa água açúcar"],
 ["Goma de tapioca hidratada (conforme rótulo)",null,null,"Cereais",30,"g","goma tapioca hidratada crepioca"],
 ["Semente de chia seca",486,16.54,"Oleaginosas",10,"g","chia sementes","USDA SR28"],
 ["Castanha-de-caju torrada salgada",570,18.5,"Oleaginosas",15,"g","castanhas castanha caju"],
 ["Castanha-do-pará crua",643,14.5,"Oleaginosas",5,"g","castanha do brasil castanhas"],
 ["Pasta de amendoim (conforme rótulo)",null,null,"Oleaginosas",15,"g","pasta de amendoim"],
 ["Requeijão light (referência)",182,13,"Laticínios",15,"g","requeijao light","TBCA"],
 ["Suco em pó sem açúcar (conforme rótulo)",null,null,"Bebidas",5,"g","refresco em po suco zero mousse"],
 ["Pipoca estourada com óleo de soja sem sal",448,9.9,"Cereais",25,"g","pipoca panela"],
 ["Pipoca estourada sem óleo (pipoqueira)",null,null,"Cereais",25,"g","pipoca pipoqueira eletrica sem oleo"],
 ["Músculo bovino sem gordura cozido com óleo e temperos",186,29.4,"Proteínas",100,"g","carne de panela desfiada bovina","TBCA"],
 ["Filé de tilápia assado (receita variável)",null,null,"Proteínas",100,"g","peixe assado tilapia forno"],
 ["Abóbora cabotiá cozida",48,1.4,"Legumes",100,"g","abobora cabotia sopa"],
 ["Chuchu cozido",19,0.4,"Legumes",80,"g","chuchu sopa"],
 ["Berinjela cozida",19,0.7,"Legumes",80,"g","berinjela legumes"],
 ["Berinjela crua (peso antes de assar)",20,1.2,"Legumes",80,"g","berinjela assada peso cru"],
 ["Abobrinha italiana crua (peso antes de assar)",19,1.1,"Legumes",80,"g","abobrinha assada peso cru"],
 ["Milho verde enlatado drenado",98,3.2,"Legumes",30,"g","milho"],
 ["Ervilha enlatada drenada",74,4.6,"Leguminosas",30,"g","ervilha"],
 ["Tomate-cereja cru (referência de tomate cru)",15,1.1,"Legumes",50,"g","tomate cereja","TACO (tomate cru genérico)"]
];
// Medidas caseiras iniciais: equivalências aproximadas, editáveis, em gramas.
// Colher cheia de arroz (20 g), de feijão (17 g), concha cheia (140 g) e
// colher de salada de frutas (38 g): exemplos TBCA. Outras medidas são
// aproximações ilustrativas, não porções recomendadas.
const units=['g','mL','unidade(s)','fatia(s)','colher(es) de sopa','colher(es) de chá','colher(es) de servir','xícara(s)','concha(s)','bife(s)','copo(s)','porção(ões)','colher(es)','bola(s)','pedaço(s)','potinho(s)','pratinho(s)','medidor(es)'];
const U=units;
const measureRules=[
 [/^pão branco torrado/,{[U[3]]:25,[U[2]]:25}],
 [/^bacon defumado/,{[U[3]]:15,[U[2]]:15,[U[4]]:10}],
 [/^extrato de tomate/,{[U[4]]:20}],
 [/^molho de tomate|^purê de tomate/,{[U[4]]:20,[U[6]]:60}],
 [/^cebola /,{[U[4]]:10}],
 [/sorvete/, {[U[13]]:60,[U[15]]:120}],
 [/gelatina/, {[U[15]]:90,[U[11]]:90}],
 [/bolo de chocolate/, {[U[3]]:50,[U[14]]:50}],
 [/pudim/, {[U[3]]:80,[U[14]]:80,[U[4]]:25}],
 [/chocolate ao leite/, {[U[14]]:30}],
 [/panetone|chocotone/, {[U[3]]:100}],
 [/torta de creme/, {[U[3]]:90,[U[14]]:90,[U[16]]:90}],
 [/pizza/, {[U[3]]:90}],
 [/salpicão/, {[U[16]]:100,[U[6]]:40}],
 [/farofa/, {[U[6]]:30,[U[4]]:15}],
 [/pernil/, {[U[3]]:80}],

 [/arroz/, {[U[7]]:160,[U[4]]:20,[U[6]]:55,[U[11]]:100}],
 [/feijão/, {[U[8]]:140,[U[4]]:17,[U[6]]:35,[U[7]]:170}],
 [/salada de frutas/, {[U[7]]:160,[U[4]]:38,[U[6]]:55,[U[11]]:150}],
 [/banana-prata/, {[U[2]]:70,[U[7]]:150}],
 [/banana-nanica/, {[U[2]]:80,[U[7]]:150}],
 [/maçã/, {[U[2]]:130,[U[7]]:125}],
 [/mamão/, {[U[3]]:150,[U[7]]:140}],
 [/pera|pêssego|goiaba|tangerina|laranja-pera|kiwi/, {[U[2]]:100,[U[7]]:140}],
 [/melancia|melão|abacaxi|manga|abacate/, {[U[3]]:100,[U[7]]:150}],
 [/morango/, {[U[2]]:12,[U[7]]:150}], [/uva/, {[U[2]]:5,[U[7]]:150}],
 [/clara de ovo/, {[U[2]]:33}], [/gema de ovo/, {[U[2]]:17}],
 [/ovo/, {[U[2]]:50,[U[11]]:100}],
 [/omelete/, {[U[11]]:100}],
 [/torrada/, {[U[2]]:15,[U[3]]:15}],
 [/pão francês/, {[U[2]]:50,[U[3]]:25}], [/pão de forma/, {[U[3]]:25,[U[2]]:25}],
 [/pão de queijo/, {[U[2]]:25}], [/tapioca/, {[U[2]]:60,[U[11]]:60}],
 [/wrap/, {[U[2]]:40}], [/bife/, {[U[9]]:100,[U[2]]:100,[U[11]]:100}],
 [/carne moída|frango desfiado/, {[U[4]]:25,[U[6]]:50,[U[7]]:140,[U[11]]:100}],
 [/frango|peixe|sardinha|atum/, {[U[11]]:100,[U[2]]:100,[U[3]]:100,[U[4]]:25}],
 [/macarrão/, {[U[7]]:140,[U[6]]:50,[U[11]]:120}],
 [/iogurte/, {[U[11]]:170,[U[2]]:170,[U[4]]:15,[U[7]]:200}],
 [/leite|suco|café|chá|água com gás|vitamina de frutas/, {[U[1]]:1,[U[7]]:200,[U[10]]:200,[U[4]]:15}],
 [/requeijão|creme de leite/, {[U[4]]:15,[U[5]]:5}],
 [/queijo parmesão/, {[U[4]]:10,[U[3]]:20}],
 [/queijo|ricota/, {[U[3]]:30,[U[2]]:30,[U[4]]:15}],
 [/aveia|amendoim/, {[U[4]]:10,[U[7]]:80,[U[5]]:3}],
 [/azeite|óleo de soja/, {[U[4]]:13,[U[5]]:4.5}],
 [/manteiga/, {[U[4]]:14,[U[5]]:5}],
 [/batata/, {[U[2]]:100,[U[4]]:25,[U[7]]:150}],
 [/tomate/, {[U[2]]:100,[U[3]]:20,[U[7]]:150}],
 [/alface|rúcula|couve manteiga crua|repolho/, {[U[7]]:35,[U[11]]:30}],
 [/cenoura|beterraba|abobrinha|brócolis|pepino|couve|salada de legumes/, {[U[4]]:20,[U[6]]:50,[U[7]]:120,[U[11]]:100}]
];
const tbca='https://www.tbca.net.br/';
const tbcaRefs={
 'Pão branco torrado sem manteiga (peso antes de torrar)':'BRC0003A','Bacon defumado frito':'BRC0170F','Macarrão com ovos cozido sem óleo':'BRC0194A','Requeijão light (referência)':'BRC0040N','Músculo bovino sem gordura cozido com óleo e temperos':'BRC0421F',
 'Cebola branca crua':'BRC0018B','Cebola roxa crua':'BRC1207B',
 'Gelatina preparada com água e açúcar':'BRD0003K',
 'Bolo de chocolate com cobertura caseiro':'BRC1009A',
 'Chocolate ao leite':'BRC0046K',
 'Pudim de leite com calda':'BRC0227K',
 'Panetone de frutas caseiro':'BRC0661A',

 'Ovo mexido sem óleo':'BRC0065J',
 'Ovo mexido com legumes e óleo (receita de referência)':'BRD0001J',
 'Tapioca sem recheio e sem manteiga':'BRC0906B',
 'Salada de frutas sem açúcar (laranja, banana, maçã e mamão)':'BRC0187C',
 'Macarrão integral cozido':'BRC0229A',
 'Pão de forma branco':'BRC0003A', 'Leite integral UHT':'BRC0044G', 'Chá sem açúcar':'BRC0015H', 'Batata inglesa assada sem óleo':'BRC0141B', 'Tilápia grelhada com óleo':'BRC0487E', 'Omelete de legumes e óleo':'BRC0038J', 'Torrada integral com margarina':'BRC0479A'
};
const tbcaFoods=new Set([...Object.keys(tbcaRefs),'Iogurte integral (média de sabores)','Leite desnatado','Macarrão de trigo cozido sem óleo']);
function foodSource(food){return food[7]|| (tbcaFoods.has(food[0])?'TBCA':food[0]==='Água com gás sem aromatizante'?'Água sem adições':'TACO')}
function perMeasure(food,unit){if(unit==='g')return 1;if(unit==='colher(es)')unit=U[4];if(!food)return null;const name=food[0].toLowerCase();const match=measureRules.find(([re,values])=>re.test(name)&&values[unit]!=null);return match?.[1][unit]??null}

const modes=['Musculação','Caminhada','Corrida','Bicicleta','Dança','Yoga / mobilidade','HIIT','Pilates','Outro'];
const activityGroups=[["Cardio e caminhada",["Caminhada lenta","Caminhada rápida","Trilha sem carga","Trilha com mochila","Trote no ritmo próprio","Corrida 8 km/h","Corrida 12 km/h","Trote no lugar","Subir escadas","Corrida em escadas","Pular corda","Aeróbico de baixo impacto","Aeróbico de alto impacto","Jump / mini-trampolim","Bike ergométrica","Bike ergométrica leve","Remo ergométrico"]],["Força e funcional",["Treino com peso corporal","Musculação vigorosa","Funcional em circuito vigoroso","HIIT moderado (referência)","HIIT vigoroso (referência)"]],["Dança e mobilidade",["Dança de salão lenta","Dança de salão recreativa","Alongamento leve","Yoga Hatha","Power yoga","Tai chi"]],["Esportes",["Futebol recreativo","Basquete recreativo","Vôlei recreativo","Tênis moderado","Raquetebol","Futebol americano / flag","Beisebol / softbol","Boliche","Golfe","Patinação com patins","Escalada","Artes marciais (treino moderado)","Boxe no saco"]],["Água e atividades especiais",["Natação recreativa","Natação crawl lenta","Natação crawl rápida","Hidroginástica","Canoagem recreativa","Caiaque moderado","Esqui aquático / wakeboard","Patinação no gelo","Esqui de fundo leve","Esqui alpino leve"]]];
function modeOptions(selected){const all=[...modes,...activityGroups.flatMap(g=>g[1])];const old=selected&&!all.includes(selected)?[selected]:[];return '<optgroup label="Modalidades gerais">'+opts([...modes,...old],selected)+'</optgroup>'+activityGroups.map(([name,vals])=>'<optgroup label="'+esc(name)+'">'+opts(vals,selected)+'</optgroup>').join('')}
// Selected reference activities, not a conversion from perceived effort.
const metRefs={'Caminhada':{met:3.8,label:'piso plano e firme, 4,5–5,5 km/h (17190)'},'Pilates':{met:2.8,label:'Pilates geral (02105)'},'Musculação':{met:3.5,label:'resistência, vários exercícios, 8–15 repetições'},'Bicicleta':{met:4,label:'pedalada de lazer, abaixo de 16 km/h'},'Yoga / mobilidade':{met:2.3,label:'yoga geral (não toda mobilidade)'},'Dança':{met:5.5,label:'Zumba por vídeo em casa'}};
Object.assign(metRefs,{"Caminhada lenta":{"met":2.8,"label":"piso firme e plano, 3,2–3,9 km/h (17152)"},"Caminhada rápida":{"met":4.8,"label":"piso firme e plano, 5,6–6,3 km/h (17200)"},"Trilha sem carga":{"met":5.3,"label":"caminhada em campos ou colinas, ritmo habitual, sem carga (17082)"},"Trilha com mochila":{"met":7.8,"label":"trilha com mochila diária (17012)"},"Trote no ritmo próprio":{"met":7.5,"label":"trote em ritmo escolhido (12020)"},"Corrida 8 km/h":{"met":8.5,"label":"corrida a 8,0–8,4 km/h (12030)"},"Corrida 12 km/h":{"met":11.8,"label":"corrida a aproximadamente 12 km/h (12080)"},"Trote no lugar":{"met":4.8,"label":"trote no lugar (12025)"},"Subir escadas":{"met":6.8,"label":"subida de escadas, geral (17131)"},"Corrida em escadas":{"met":15,"label":"corrida subindo escadas (12170)"},"Pular corda":{"met":11,"label":"pular corda, geral (02068)"},"Aeróbico de baixo impacto":{"met":4.8,"label":"dança aeróbica moderada de baixo impacto (02005)"},"Aeróbico de alto impacto":{"met":8,"label":"dança aeróbica vigorosa de alto impacto (02006)"},"Jump / mini-trampolim":{"met":4.5,"label":"trote no mini-trampolim (12027)"},"Bike ergométrica":{"met":6.8,"label":"bicicleta estacionária, geral (01200)"},"Bike ergométrica leve":{"met":4,"label":"50 W, pedalada estacionária leve (01214)"},"Remo ergométrico":{"met":5,"label":"remo estacionário, menos de 100 W, moderado (02071)"},"Treino com peso corporal":{"met":3,"label":"exercícios de resistência com peso corporal, geral (02056)"},"Musculação vigorosa":{"met":6,"label":"resistência vigorosa com pesos, máquinas ou levantamento (02050)"},"Funcional em circuito vigoroso":{"met":7.5,"label":"circuito vigoroso com resistência e pouco descanso (02040)"},"HIIT moderado (referência)":{"met":7,"label":"intervalos de alta intensidade com esforço moderado, referência (02210)"},"HIIT vigoroso (referência)":{"met":11,"label":"intervalos vigorosos com exercícios de corpo inteiro, como Tabata (02214)"},"Dança de salão lenta":{"met":3,"label":"dança de salão lenta (03040)"},"Dança de salão recreativa":{"met":6,"label":"dança de salão recreativa (03042)"},"Alongamento leve":{"met":2.3,"label":"alongamento suave (02101)"},"Yoga Hatha":{"met":2.3,"label":"Yoga Hatha (02150)"},"Power yoga":{"met":4,"label":"Power yoga (02160)"},"Tai chi":{"met":3.3,"label":"Tai chi ou qi gong, geral (15670)"},"Futebol recreativo":{"met":7,"label":"futebol casual (15610)"},"Basquete recreativo":{"met":6,"label":"basquete geral sem partida (15050)"},"Vôlei recreativo":{"met":3,"label":"vôlei não competitivo em equipe (15720)"},"Tênis moderado":{"met":6.8,"label":"tênis geral de esforço moderado (15675)"},"Raquetebol":{"met":7,"label":"raquetebol, geral (15530)"},"Futebol americano / flag":{"met":8,"label":"flag football geral (15230)"},"Beisebol / softbol":{"met":5,"label":"beisebol ou softbol moderado, geral (15620)"},"Boliche":{"met":3.8,"label":"boliche em pista coberta (15092)"},"Golfe":{"met":4.5,"label":"golfe, geral (15255)"},"Patinação com patins":{"met":7,"label":"patinação sobre rodas (15590)"},"Escalada":{"met":5.8,"label":"escalada de dificuldade baixa a moderada (15537)"},"Artes marciais (treino moderado)":{"met":10.3,"label":"artes marciais em ritmo moderado, incluindo taekwondo (15430)"},"Boxe no saco":{"met":5.8,"label":"boxe em saco (15110)"},"Natação recreativa":{"met":6,"label":"natação de lazer, sem voltas cronometradas (18310)"},"Natação crawl lenta":{"met":5.8,"label":"crawl lento, voltas recreativas (18240)"},"Natação crawl rápida":{"met":9.8,"label":"crawl rápido, voltas vigorosas (18230)"},"Hidroginástica":{"met":5.5,"label":"hidroginástica geral (18355)"},"Canoagem recreativa":{"met":3.5,"label":"canoagem ou remo de lazer (18070)"},"Caiaque moderado":{"met":5,"label":"caiaque em esforço moderado (18100)"},"Esqui aquático / wakeboard":{"met":6,"label":"esqui aquático ou wakeboard (18150)"},"Patinação no gelo":{"met":7,"label":"patinação no gelo geral (19030)"},"Esqui de fundo leve":{"met":6.8,"label":"esqui de fundo a 4 km/h, esforço leve (19080)"},"Esqui alpino leve":{"met":4.3,"label":"descida alpina leve, só tempo ativo (19150)"}});
const rhythms=['Brisa','Clássico','Pegando fogo'];
const MEAL_LIMIT=10, MEAL_PREVIEW=6;
const mealIcons={'Café da manhã':'breakfast','Almoço':'lunch','Lanche':'snack','Jantar':'dinner','Ceia':'supper','Outro':'othermeal'};
const primaryPages=['today','meals','workouts','more'];
const allPages=[...primaryPages,'history','profile','reference','ideas'];
const blank=()=>({version:1,profile:null,settings:{sound:true,notify:false,interval:60,motion:false,energy:true},records:[]});
let state=blank(), storageOK=true, page='today', day=dateKey(), historyType='water', historyPeriod='week', historyView='summary', historyAnchor=dateKey(), evolutionType='water', step=1, draft={name:'',height:'',weight:'',avatar:0,adult:false,waterGoal:''}, routeStack=[], audioContext, closeDirty=false, sheetInitial='', toastTimer, undoAction, installPrompt, notifyTimer, mealDraft=[], mealEditing=-1, mealRemoved=null, mealEditorOpen=true, mealListOpen=false, mealConfirmed=-1, mealConfirmation="", foodSearchAwaiting=false, mealMomentManual=false;
try{const raw=localStorage.getItem(KEY);if(raw){const parsed=JSON.parse(raw);if(validState(parsed))state={...blank(),...parsed,settings:{...blank().settings,...parsed.settings}}}}catch(e){storageOK=false;}
function validState(s){return s&&s.version===1&&(!s.profile||(typeof s.profile.name==='string'&&s.profile.name.length<=40))&&Array.isArray(s.records)&&s.records.every(r=>r&&typeof r.id==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&Object.hasOwn(types,r.type)&&Number.isFinite(r.amount??0)&&Number.isFinite(r.minutes??0)&&['name','note','category','mode','rhythm','time','start','end','portion'].every(k=>r[k]==null||typeof r[k]==='string')&&(r.kcal==null||Number.isFinite(r.kcal))&&(r.energy==null||Number.isFinite(r.energy))&&(r.items==null||(r.type==='meals'&&Array.isArray(r.items)&&r.items.length>0&&r.items.length<=50&&r.items.every(validMealItem))));}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true;return true}catch(e){storageOK=false;showToast('Sem espaço ou permissão para salvar. Exporte uma cópia.');return false}}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function dateKey(d=new Date()){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function dateAt(s){return new Date(s+'T12:00:00')}
function addDays(s,n){let d=dateAt(s);d.setDate(d.getDate()+n);return dateKey(d)}
function timeNow(){return new Date().toTimeString().slice(0,5)}
function fmtDate(s,opts={day:'2-digit',month:'short'}){return dateAt(s).toLocaleDateString('pt-BR',opts).replaceAll('.','')}
function num(n,d=0){return Number(n).toLocaleString('pt-BR',{maximumFractionDigits:d})}
function mins(m){return m<60?num(m)+' min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'')}
function ml(m){return m>=1000?num(m/1000,2)+' L':num(m)+' mL'}
function id(){return globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2)}
function int(v,min,max){let n=Number(v);return Number.isFinite(n)&&n>=min&&n<=max?n:null}
function avatar(n=0){n=Math.max(0,Math.min(7,Number(n)||0));return '<span class="avatar" style="background-position:'+(n%3*50)+'% '+(Math.floor(n/3)*50)+'%" aria-hidden="true"></span>'}
function avGrid(n){return '<div class="avatar-grid" role="group" aria-label="Escolher avatar">'+avNames.map((a,i)=>'<button type="button" class="avatar-choice" data-avatar="'+i+'" aria-label="'+a+'" aria-pressed="'+(i===Number(n))+'">'+avatar(i)+'</button>').join('')+'</div>'}
function icon(name){const wrap=s=>'<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#181437" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+s+'</svg>';
const paths={
 home:'<path fill="#ff3d98" d="M7 30 32 8l25 22-7 1v25H15V31z"/><path fill="#fff9e9" d="M26 55V37h12v18"/><path d="m11 26 21-18 21 18"/>',
 water:'<g transform="rotate(13 32 32)"><rect x="21" y="4" width="23" height="11" rx="4" fill="#ff42a6"/><path fill="#41e2e7" d="M19 15h27l4 38q0 7-7 7H21q-7 0-7-7z"/><path fill="#fff9e9" d="M16 28h32v19H16z"/><path fill="#ff6bb1" d="M17 31h31v6H17z"/><path d="M44 7q15-2 13 13"/></g>',
 meals:'<path fill="#66dbbc" d="M13 29Q5 12 21 11q5-9 13 3 9-8 14 4 10-1 10 12"/><circle cx="24" cy="24" r="8" fill="#f8646d"/><circle cx="43" cy="25" r="8" fill="#ffbb37"/><path fill="#ff5aa2" d="M7 32h50Q53 55 32 55 11 55 7 32z"/><path d="M16 37h32M25 56h14"/>',
 workouts:'<g transform="rotate(-18 32 32)"><rect x="18" y="26" width="28" height="13" rx="4" fill="#ef96ff"/><rect x="6" y="18" width="12" height="30" rx="4" fill="#9c63f5"/><rect x="15" y="13" width="12" height="40" rx="4" fill="#c78bff"/><rect x="37" y="13" width="12" height="40" rx="4" fill="#c78bff"/><rect x="48" y="18" width="10" height="30" rx="4" fill="#9c63f5"/></g>',
 sleep:'<path d="M37 6A25 25 0 1 0 56 43 24 24 0 0 1 37 6z" fill="#ffe54b"/><path d="M43 8h10l-10 9h10M49 23h8l-8 7h8"/><path d="m18 35 3 2 3-2m8 12 4-2" />',
 more:'<circle cx="14" cy="32" r="5" fill="#181437"/><circle cx="32" cy="32" r="5" fill="#181437"/><circle cx="50" cy="32" r="5" fill="#181437"/>',
 breakfast:'<path d="M10 20h36l-3 22Q41 49 28 49T13 42z" fill="#ff66a8"/><path d="M46 22h5q10 0 8 10-1 6-13 7" fill="#fff9e9"/><path d="M8 50h43l-5 6H14z" fill="#ffe54b"/><path d="M20 16q-5-5 0-10m10 10q-5-5 0-10m10 10q-5-5 0-10" stroke="#19bfc1"/><path d="M16 25h24" stroke="#fff9e9"/>',
 lunch:'<circle cx="32" cy="32" r="24" fill="#ffe54b"/><circle cx="32" cy="32" r="17" fill="#fff9e9"/><path d="M21 34q-2-9 10-10 10-2 13 8l-4 10-13 1z" fill="#fd8d80"/><circle cx="27" cy="24" r="5" fill="#66dbbc"/><path d="M7 12v21m-4-21v9q0 5 8 5v-14M54 13q8 8 2 17h-3v20" fill="none" stroke="#181437"/>',
 snack:'<path d="M32 18q-9-11-18-4C-1 26 14 55 25 55l7-4 7 4c11 0 26-29 11-41q-9-7-18 4z" fill="#ff65a8"/><path d="M32 19q3-12 0-15m2 10q10-14 20-7-4 11-20 7z" fill="#66dbbc"/><path d="M14 28q1-5 6-8" stroke="#fff9e9"/>',
 dinner:'<path d="M9 31h46v6q-1 17-23 17T9 37z" fill="#b98cff"/><path d="M4 31h56M21 56h22" stroke="#181437"/><path d="M14 27q1-22 18-22t18 22z" fill="#ffdc46"/><path d="M28 5h8M21 16q2-5 5-6" stroke="#181437"/><path d="M11 31h42" stroke="#fff9e9"/>',
 supper:'<path d="M33 7a17 17 0 1 0 17 22A18 18 0 0 1 33 7z" fill="#ffe54b"/><path d="M9 33h46v4q-1 18-23 18T9 37z" fill="#a98bf7"/><path d="M5 33h54M22 57h20" stroke="#181437"/><path d="m48 8 2 5 5 1-4 4v6l-5-3-5 3 1-6-4-4 5-1z" fill="#ff76b3"/>',
 othermeal:'<circle cx="32" cy="32" r="24" fill="#6ae5df"/><path d="M22 12v14q0 6-6 6t-6-6V12m6 0v40M42 13q-11 7-9 23h9V13zm0 23v16" fill="#ffebe4"/><path d="M53 41v9m-4-5h8M29 10v7m-3-3h6" stroke="#f74295"/>',
 history:'<rect x="7" y="10" width="50" height="43" rx="7" fill="#ff6bab"/><path fill="#ffe54b" d="M13 16h38v22H13z"/><circle cx="23" cy="27" r="6" fill="#fff9e9"/><circle cx="41" cy="27" r="6" fill="#fff9e9"/><path d="M23 27h18M16 48l4-6h24l4 6"/>'
};return wrap(paths[name]||paths.more)}
function subHeader(title,em='✦',back=true,extra=''){return '<header class="subhero">'+(back?'<button class="back" type="button" data-action="back" aria-label="Voltar"><span aria-hidden="true" class="back-arrow">←</span><span>Voltar</span></button>':'')+'<span class="hero-icon" aria-hidden="true">'+em+'</span><h1>'+esc(title)+'</h1>'+(extra||'<span class="logo-star" aria-hidden="true">✦</span>')+'</header>'}
function hero(profile=false){return '<header class="hero"><img class="hero-art" src="assets/hero.webp" alt=""><div class="wordmark">BORA,<b>CORPITCHO!</b></div><span class="logo-star" aria-hidden="true">★</span>'+(profile?'<button class="profile-quick" data-go="profile" aria-label="Abrir meu perfil">'+avatar(state.profile.avatar)+'</button>':'')+'</header>'}
function nav(){return '<nav class="nav" aria-label="Menu principal">'+[['today','home','Hoje'],['meals','meals','Refeições'],['workouts','workouts','Treinos'],['more','more','Mais']].map(([p,i,l])=>'<button data-go="'+p+'" '+((page===p||(['reference','ideas'].includes(page)&&p===(routeStack.at(-1)==='meals'?'meals':'more'))||(p==='more'&&['profile','history'].includes(page)))?'class="active" aria-current="page"':'')+'><span class="mini-icon">'+icon(i)+'</span>'+l+'</button>').join('')+'</nav>'}
function records(type,date=day){return state.records.filter(r=>r.type===type&&r.date===date).sort((a,b)=>(b.time||b.end||'').localeCompare(a.time||a.end||''))}
function total(type,date=day){return records(type,date).reduce((s,r)=>s+(type==='water'?r.amount:type==='meals'?1:r.minutes),0)}
function dayPicker(){return '<div class="day-picker"><strong>'+(day===dateKey()?'SEU DIA DE HOJE':fmtDate(day,{weekday:'long',day:'numeric',month:'long'}))+'</strong><label><span class="small" style="position:absolute;left:-9999px">Data do diário</span><input id="day" aria-label="Data do diário" type="date" value="'+day+'" max="'+dateKey()+'"></label></div>'}
function metric(type,val,note,label){let color=type,goal=type==='water'?Number(state.profile.waterGoal)||0:0;return '<article class="metric '+color+'"><span class="spark" aria-hidden="true">✦</span><div class="iconbig">'+icon(type)+'</div><h2>'+types[type]+'</h2><div class="value">'+esc(val)+'</div>'+(goal?'<div class="progress" role="progressbar" aria-label="Água registrada" aria-valuemin="0" aria-valuemax="'+goal+'" aria-valuenow="'+Math.min(total('water'),goal)+'"><i style="width:'+Math.min(100,total('water')/goal*100)+'%"></i></div>':'<div class="card-note">'+esc(note)+'</div>')+'<button class="pill" data-add="'+type+'">+ '+label+'</button><button type="button" class="metric-link" data-view="'+type+'">Ver registros <span aria-hidden="true">›</span></button></article>'}
function today(){let goal=Number(state.profile.waterGoal)||0,w=total('water'),m=total('meals'),t=total('workouts'),s=total('sleep');return hero(true)+'<main id="main" class="main"><div class="welcome"><div><h1>Oi, '+esc(state.profile.name)+'! <span aria-hidden="true">💖</span></h1><p>Seu ritmo, seu cuidado.</p></div><span class="date">'+fmtDate(day,{weekday:'long',day:'numeric',month:'short'})+'</span></div>'+dayPicker()+'<div class="card-grid">'+metric('water',ml(w)+(goal?' / '+ml(goal):''),'Hidrata, estrela!','água')+metric('meals',m+' '+(m===1?'registro':'registros'),'Bora abastecer!','refeição')+metric('workouts',t?mins(t):'0 min','No seu ritmo','treino')+metric('sleep',s?mins(s):'Sem registro','Hora de recarregar','sono')+'</div><button class="tunnel" data-go="history"><span class="sticker cassette" aria-hidden="true"></span><span><b>Túnel do Tempo</b><br><span class="small">Como foi sua semana?</span></span><span class="arrow">›</span></button><section class="section"><div class="section-head"><h2>Registros do dia</h2></div>'+entries(state.records.filter(r=>r.date===day).sort((a,b)=>(b.time||b.end||'').localeCompare(a.time||a.end||'')))+'</section></main>'+nav()}
function validMealItem(x){return x&&typeof x.name==='string'&&x.name.trim()&&x.name.length<=120&&(x.qty==null||(Number.isFinite(x.qty)&&x.qty>0))&&typeof x.unit==='string'&&(x.kcal==null||(Number.isFinite(x.kcal)&&x.kcal>=0))&&(x.foodIndex==null||typeof x.foodIndex==='string')&&(x.gramsPerUnit==null||(Number.isFinite(x.gramsPerUnit)&&x.gramsPerUnit>0))&&['protein','carbs','fat'].every(k=>x[k]==null||Number.isFinite(x[k])&&x[k]>=0)}
function mealItems(r){return Array.isArray(r.items)&&r.items.length?r.items.map(x=>({...x})):[{name:r.name||'Alimento',qty:r.qty??null,unit:r.unit||'g',kcal:r.kcal??null,foodIndex:String(r.foodIndex??''),gramsPerUnit:null}]}
function itemPortion(x){return x.qty?num(x.qty,1)+' '+x.unit+(x.unit!=='g'&&x.gramsPerUnit?' (~'+num(x.qty*x.gramsPerUnit,1)+' g)':''):'Porção não informada'}
function portionGrams(x){return x.qty==null?null:x.unit==='g'?x.qty:x.gramsPerUnit>0?x.qty*x.gramsPerUnit:null}
function proteinFor(x){if(x.protein!=null)return x.protein;if(!x.foodIndex||!foods[Number(x.foodIndex)]||foods[Number(x.foodIndex)][0]!==x.name)return null;const f=foods[Number(x.foodIndex)],g=portionGrams(x);return f[2]!=null&&g!=null?f[2]*g/100:null}
function nutrientTotal(items,key){const vals=items.map(x=>key==='protein'?proteinFor(x):x[key]).filter(v=>v!=null&&Number.isFinite(v));return {sum:vals.reduce((s,v)=>s+v,0),known:vals.length,missing:items.length-vals.length}}
function mealEnergy(items){const values=items.filter(x=>x.kcal!=null);return {known:values.length,missing:items.length-values.length,sum:values.reduce((a,x)=>a+x.kcal,0)}}
function entryTitle(r){return r.type==='water'?ml(r.amount)+' de água':r.type==='sleep'?mins(r.minutes)+' de sono':r.type==='workouts'?r.mode:(Array.isArray(r.items)&&r.items.length>1?r.category||'Refeição':r.name)}
function entryMeta(r){if(r.type==='meals'){const items=mealItems(r),en=mealEnergy(items);return [items.length>1?'':r.category||'Refeição',r.time||'',items.length>1?items.length+' alimentos':itemPortion(items[0])].filter(Boolean).join(' · ')+(state.settings.energy&&en.known?' · ~'+num(en.sum)+' kcal'+(en.missing?' (parcial)':''):'')}return r.type==='water'?(r.time||''):r.type==='sleep'?r.start+' → '+r.end:mins(r.minutes)+' · '+r.rhythm+(state.settings.energy&&r.energy!=null?' · ~'+num(r.energy)+' kcal estimadas':'')}
function entryFoodLine(x){return '<span class="entry-food">'+esc(x.name)+' · '+esc(itemPortion(x))+(state.settings.energy&&x.kcal!=null?' · ~'+num(x.kcal)+' kcal':'')+'</span>'}
function mealPreview(r){
  if(r.type!=='meals'||!Array.isArray(r.items)||r.items.length<=1)return '';
  const first=r.items.slice(0,MEAL_PREVIEW),rest=r.items.slice(MEAL_PREVIEW);
  return '<div class="entry-foods muted">'+first.map(entryFoodLine).join('')+(rest.length?'<details class="meal-details"><summary class="meal-expand"><span class="meal-expand-label">Expandir (+'+rest.length+')</span><span class="meal-collapse-label">Recolher</span><span class="expand-chevron" aria-hidden="true">⌄</span></summary><div class="meal-extra">'+rest.map(entryFoodLine).join('')+'</div></details>':'')+'</div>';
}
function entries(list,manage=false){return list.length?'<div class="stack">'+list.map(r=>'<article class="entry'+(r.type==='meals'?' entry-meal':'')+'"><span class="mini-icon'+(r.type==='meals'?' meal-type-icon':'')+'">'+icon(r.type==='meals'?mealIcons[r.category]||'othermeal':r.type)+'</span><div class="grow"><strong>'+esc(entryTitle(r))+'</strong><small>'+esc(entryMeta(r))+'</small>'+mealPreview(r)+(r.approximate?'<small class="approx-badge">~ Registro aproximado</small>':'')+(r.occasion?'<small class="muted">✦ '+esc(r.occasion)+'</small>':'')+(r.note?'<small class="muted">'+esc(r.note)+'</small>':'')+'</div><div class="entry-actions"><button class="edit" data-edit="'+esc(r.id)+'" aria-label="Editar '+esc(entryTitle(r))+'">✎</button>'+(manage?'<button class="edit danger" data-delete="'+esc(r.id)+'" aria-label="Excluir '+esc(entryTitle(r))+'">×</button>':'')+'</div></article>').join('')+'</div>':'<div class="empty"><span aria-hidden="true">✦</span><p><strong>Nada registrado por aqui ainda.</strong></p><p class="small">Comece quando fizer sentido para você.</p></div>'}
const ideaList=[
 {name:'Energia da manhã',icon:'breakfast',meal:'Café da manhã',tags:['Rápido','Econômico'],foods:['Ovo mexido sem óleo','Pão francês','Café sem açúcar (infusão 10%)'],desc:'Ovo, pão e café.'},
 {name:'Bora abastecer',icon:'lunch',meal:'Almoço',tags:['Econômico'],foods:['Arroz branco cozido','Feijão carioca cozido','Peito de frango sem pele grelhado','Tomate cru com sementes'],desc:'Arroz, feijão, frango e tomate.'},
 {name:'Pausa gostosa',icon:'snack',meal:'Lanche',tags:['Rápido','Econômico','Pós-treino'],foods:['Iogurte natural','Banana-prata crua','Aveia em flocos'],desc:'Iogurte, banana e aveia.'},
 {name:'Noite tranquila',icon:'dinner',meal:'Jantar',tags:['Rápido'],foods:['Wrap / Rap10','Queijo muçarela','Cenoura crua'],desc:'Wrap de queijo e cenoura.'},
 {name:'Reforço do treino',icon:'snack',meal:'Lanche',tags:['Rápido','Pós-treino'],foods:['Whey protein (conforme rótulo)','Banana-prata crua','Leite integral UHT'],desc:'Uma opção de vitamina; whey é opcional. Valores conforme rótulo e porção.'},
 {name:'Dia de festa',icon:'supper',meal:'Outro',tags:['Festa'],foods:['Sorvete de chocolate (conforme rótulo)','Torta de creme com creme de avelã (receita variável)','Gelatina colorida com creme'],desc:'Sobremesas e ocasiões especiais também fazem parte.'}
,
 {"name":"Mingau Corpitcho","icon":"snack","meal":"Lanche","tags":["Econômico","Pós-treino"],"foods":["Mix de aveia, soja, linhaça e amendoim (seco)","Banana-prata crua"],"grams":[50,70],"desc":"Mix seco: 400 g de farinha de aveia, 400 g de extrato de soja, 100 g de linhaça moída e 100 g de amendoim torrado triturado. Cozinhe 50 g do mix com água conforme os rótulos, mexendo até ficar cremoso; finalize com banana. Canela opcional. Contém soja e amendoim; confira alergênicos. Leite, se usado, deve ser lançado à parte."},
 {"name":"Panquequinha de banana e aveia","icon":"breakfast","meal":"Café da manhã","tags":["Rápido","Econômico"],"foods":["Banana-prata crua","Farinha de aveia (seca)","Ovo mexido sem óleo"],"grams":[70,25,50],"desc":"Amasse a banana, misture com um ovo e farinha de aveia. Cozinhe em frigideira antiaderente até o ovo firmar completamente. Registre óleo à parte se usar."},
 {"name":"Cuscuz com ovos","icon":"breakfast","meal":"Café da manhã","tags":["Rápido","Econômico"],"foods":["Cuscuz de milho cozido com sal","Ovo cozido (sem casca)"],"grams":[100,100],"desc":"Prepare o cuscuz conforme o pacote, cozinhe os ovos e sirva juntos."},
 {"name":"Mandioca com frango","icon":"lunch","meal":"Almoço","tags":["Econômico","Pós-treino"],"foods":["Mandioca cozida","Frango desfiado (peito cozido sem pele)","Tomate cru com sementes"],"grams":[120,100,80],"desc":"Cozinhe bem a mandioca e descarte a água. Sirva com frango desfiado já cozido e tomate picado; registre óleo ou molho se acrescentar."},
 {"name":"Iogurte crocante de maçã","icon":"snack","meal":"Lanche","tags":["Rápido","Econômico"],"foods":["Iogurte natural","Maçã Fuji com casca","Amendoim torrado sem sal"],"grams":[170,130,15],"desc":"Pique a maçã e junte ao iogurte com amendoim torrado picado. Contém leite e amendoim."},
 {"name":"Vitamina cremosa de soja e banana","icon":"snack","meal":"Lanche","tags":["Rápido","Pós-treino"],"foods":["Extrato de soja em pó (seco)","Banana-prata crua"],"grams":[30,70],"desc":"Prepare o extrato de soja com água conforme o rótulo e bata com a banana. Contém soja. Registre outros ingredientes se usar."},
 {"name":"Batata, sardinha e legumes","icon":"dinner","meal":"Jantar","tags":["Econômico","Pós-treino"],"foods":["Batata inglesa cozida","Sardinha assada","Cenoura cozida"],"grams":[150,100,80],"desc":"Sirva batata e cenoura cozidas com sardinha assada. Registre óleo se utilizar."}
,
 {"name":"Cuscuz cremoso, ovos e café","meal":"Café da manhã","icon":"breakfast","tags":["Rápido","Econômico"],"foods":["Cuscuz de milho cozido com sal","Ovo mexido sem óleo","Requeijão","Café sem açúcar (infusão 10%)"],"grams":[100,100,15,100],"desc":"Hidrate o flocão e cozinhe conforme o pacote. Sirva com ovos mexidos, requeijão e café sem açúcar."},
 {"name":"Pão na chapa, queijo branco e mamão","meal":"Café da manhã","icon":"breakfast","tags":["Rápido","Econômico"],"foods":["Pão francês","Queijo minas frescal","Mamão Formosa cru"],"grams":[50,30,150],"desc":"Toste o pão na chapa sem gordura, recheie com queijo branco e sirva com mamão. Pode trocar por pão integral, ricota ou banana; ajuste os ingredientes."},
 {"name":"Crepioca de frango","meal":"Café da manhã","icon":"breakfast","tags":["Rápido","Econômico"],"foods":["Goma de tapioca hidratada (conforme rótulo)","Ovo mexido sem óleo","Frango desfiado (peito cozido sem pele)"],"grams":[30,50,60],"desc":"Misture 1 ovo com cerca de 2 colheres de goma (confira o peso no rótulo). Cozinhe os dois lados até firmar e recheie com frango. Queijo é uma alternativa."},
 {"name":"Iogurte com chia, aveia e morango","meal":"Café da manhã","icon":"breakfast","tags":["Rápido","Econômico"],"foods":["Iogurte natural","Aveia em flocos","Semente de chia seca","Morango cru"],"grams":[170,20,8,80],"desc":"Misture chia ao iogurte e deixe hidratar; acrescente aveia e morangos. Banana é uma alternativa."},
 {"name":"Omelete de tomate com pão integral","meal":"Café da manhã","icon":"breakfast","tags":["Rápido","Econômico"],"foods":["Ovo mexido sem óleo","Tomate cru com sementes","Pão de forma integral"],"grams":[100,50,25],"desc":"Bata dois ovos com tomate e orégano. Cozinhe em frigideira antiaderente até firmar. Sirva com pão; registre óleo se usado."},
 {"name":"Mousse rápida de leite em pó","meal":"Lanche","icon":"snack","tags":["Rápido","Econômico"],"foods":["Leite em pó desnatado","Suco em pó sem açúcar (conforme rótulo)"],"grams":[30,3],"desc":"Bata o leite em pó com água gelada e suco sem açúcar conforme o rótulo. Refrigere até ficar cremoso. Whey é alternativa; confira o rótulo."},
 {"name":"Maçã com castanha de caju","meal":"Lanche","icon":"snack","tags":["Rápido","Econômico"],"foods":["Maçã Fuji com casca","Castanha-de-caju torrada salgada"],"grams":[130,15],"desc":"Sirva a fruta com castanhas. Pode trocar por banana ou pasta de amendoim; ajuste o registro."},
 {"name":"Sanduíche natural de atum","meal":"Lanche","icon":"snack","tags":["Rápido","Econômico"],"foods":["Pão de forma integral","Atum em conserva em óleo","Cenoura crua","Requeijão light (referência)"],"grams":[50,60,30,15],"desc":"Escorra o atum, misture com cenoura e requeijão, recheie duas fatias. Mantenha refrigerado."},
 {"name":"Pipoca da tarde","meal":"Lanche","icon":"snack","tags":["Rápido","Econômico"],"foods":["Pipoca estourada com óleo de soja sem sal"],"grams":[25],"desc":"Estoure milho na panela com pouco óleo. Registre o peso da pipoca pronta e ajuste se usar pipoqueira sem óleo; tempere a gosto."},
 {"name":"Vitamina de leite, fruta e aveia","meal":"Lanche","icon":"snack","tags":["Rápido","Econômico"],"foods":["Leite integral UHT","Polpa de manga congelada","Aveia em flocos"],"grams":[200,100,15],"desc":"Bata leite, polpa ou fruta congelada e aveia. Se trocar a fruta ou adicionar açúcar, ajuste os itens."},
 {"name":"Prato feito com salada","meal":"Almoço","icon":"lunch","tags":["Econômico","Pós-treino"],"foods":["Arroz branco cozido","Feijão carioca cozido","Peito de frango sem pele grelhado","Alface crespa crua","Tomate cru com sementes","Pepino cru"],"grams":[100,100,100,30,60,50],"desc":"Sirva arroz, feijão, frango grelhado e salada. Registre óleo ou molho adicional."},
 {"name":"Carne de panela com purê e brócolis","meal":"Almoço","icon":"lunch","tags":["Econômico"],"foods":["Músculo bovino sem gordura cozido com óleo e temperos","Batata inglesa cozida","Brócolis cozido"],"grams":[100,120,80],"desc":"Cozinhe a carne até macia. Amasse a batata; se acrescentar leite ou manteiga, registre. Sirva com brócolis."},
 {"name":"Tilápia ao forno com batata e arroz","meal":"Almoço","icon":"lunch","tags":["Pós-treino"],"foods":["Filé de tilápia assado (receita variável)","Batata inglesa assada sem óleo","Arroz branco cozido","Alface crespa crua"],"grams":[120,100,80,30],"desc":"Asse o peixe até bem cozido e as batatas até macias; sirva com arroz e folhas. Óleo e temperos variam."},
 {"name":"Macarrão com carne e abobrinha","meal":"Almoço","icon":"lunch","tags":["Econômico","Pós-treino"],"foods":["Macarrão com ovos cozido sem óleo","Molho de tomate industrializado","Carne moída (acém cozido)","Abobrinha italiana cozida"],"grams":[120,60,80,60],"desc":"Cozinhe a massa, aqueça molho (caseiro se preferir), junte carne refogada e abobrinha. Ajuste massa e molho usados."},
 {"name":"Omelete de forno com milho e legumes","meal":"Almoço","icon":"lunch","tags":["Econômico"],"foods":["Ovo mexido sem óleo","Cenoura cozida","Milho verde enlatado drenado","Ervilha enlatada drenada","Queijo muçarela","Arroz branco cozido","Alface crespa crua"],"grams":[100,40,20,20,20,80,30],"desc":"Misture ovos, legumes e queijo. Leve ao forno até firmar completamente; sirva com arroz e salada."},
 {"name":"Sopa de legumes com frango","meal":"Jantar","icon":"dinner","tags":["Rápido","Econômico"],"foods":["Abóbora cabotiá cozida","Chuchu cozido","Cenoura cozida","Frango desfiado (peito cozido sem pele)"],"grams":[100,80,60,100],"desc":"Cozinhe legumes, bata com a água do cozimento e junte frango desfiado. Registre óleo ou creme adicional."},
 {"name":"Wrap de carne moída e salada","meal":"Jantar","icon":"dinner","tags":["Rápido","Econômico"],"foods":["Wrap / Rap10","Carne moída (acém cozido)","Alface crespa crua","Tomate cru com sementes","Requeijão"],"grams":[40,80,30,40,15],"desc":"Aqueça a tortilha, recheie com carne cozida, folhas, tomate e requeijão. Confira o rótulo."},
 {"name":"Salada completa de ovo e atum","meal":"Jantar","icon":"dinner","tags":["Rápido","Econômico"],"foods":["Alface crespa crua","Tomate-cereja cru (referência de tomate cru)","Ovo cozido (sem casca)","Atum em conserva em óleo","Azeite de oliva extravirgem"],"grams":[50,70,50,60,5],"desc":"Monte folhas, tomate, ovo cozido e atum escorrido. Tempere com azeite; proteína alternativa conforme tolerância."},
 {"name":"Legumes assados com frango","meal":"Jantar","icon":"dinner","tags":["Rápido","Econômico"],"foods":["Abobrinha italiana crua (peso antes de assar)","Berinjela crua (peso antes de assar)","Cenoura crua","Peito de frango sem pele grelhado","Azeite de oliva extravirgem"],"grams":[80,80,60,100,5],"desc":"Pese legumes crus, corte e asse com azeite. Sirva com frango grelhado; omelete é alternativa."},
 {"name":"Arroz, feijão e proteína na janta","meal":"Jantar","icon":"dinner","tags":["Econômico","Pós-treino"],"foods":["Arroz branco cozido","Feijão carioca cozido","Peito de frango sem pele grelhado","Abobrinha italiana cozida","Cenoura cozida"],"grams":[80,70,100,80,60],"desc":"Aproveite ingredientes do almoço com legumes. Ajuste à fome; não é preciso reduzir porções obrigatoriamente."}
];
let ideaFilter='Todas',ideaMeal='Todas';
function ideaItems(idea){return idea.foods.map((name,i)=>{const index=foods.findIndex(x=>x[0]===name), f=foods[index],g=idea.grams?.[i]??null;return {name,qty:g,unit:g!=null?'g':f?.[5]||'g',kcal:g!=null&&f?.[1]!=null?Math.round(f[1]*g/100):null,foodIndex:index>=0?String(index):'',gramsPerUnit:null,protein:g!=null&&f?.[2]!=null?Math.round(f[2]*g/10)/10:null,carbs:null,fat:null}})}
function ideaNutrition(idea){if(!idea.grams)return '';const items=ideaItems(idea),en=mealEnergy(items),p=items.reduce((sum,x)=>sum+(x.protein||0),0);return '<p class="small muted">Exemplo: '+idea.grams.map((g,i)=>esc(idea.foods[i])+' '+num(g)+' g').join(' · ')+'</p>'+(state.settings.energy?'<p class="energy-note">'+(en.known?'~'+num(en.sum)+' kcal'+(en.missing?' (parcial)':''):'Kcal sem estimativa')+' · '+(items.some(x=>x.protein!=null)?'~'+num(p,1)+' g de proteína'+(items.some(x=>x.protein==null)?' (parcial)':''):'Proteína sem estimativa')+' · ajuste as porções</p>':'')}
function ideas(){return subHeader('Ideias pro seu dia','🍓')+'<main id="main" class="main"><section class="panel pink"><h2>O que combina com hoje?</h2><p class="small">Inspiração, não cardápio obrigatório. Escolha e ajuste ao seu gosto.</p><div class="chips idea-filters">'+['Todas','Rápido','Econômico','Pós-treino','Festa'].map(t=>'<button type="button" data-idea-filter="'+esc(t)+'" aria-pressed="'+(ideaFilter===t)+'">'+esc(t)+'</button>').join('')+'</div><label class="field" style="margin-top:12px">Filtrar por refeição<select id="idea-meal">'+opts(['Todas','Café da manhã','Lanche','Almoço','Jantar','Ceia','Outro'],ideaMeal)+'</select></label></section><div class="idea-grid">'+ideaList.map((x,i)=>[x,i]).filter(([x])=>(ideaFilter==='Todas'||x.tags.includes(ideaFilter))&&(ideaMeal==='Todas'||x.meal===ideaMeal)).map(([x,i])=>'<article class="panel idea-card"><div class="row"><span class="mini-icon">'+icon(x.icon)+'</span><h2>'+esc(x.name)+'</h2></div><p>'+esc(x.desc)+'</p>'+ideaNutrition(x)+'<div class="small muted">'+esc(x.tags.join(' · '))+'</div><button class="secondary wide" type="button" data-idea="'+i+'">Usar como sugestão</button></article>').join('')+'</div><section class="panel"><h2>Seu movimento, seu ritmo</h2><p>Uma caminhada, dança, treino de força ou pausa de mobilidade: escolha conforme disposição, segurança e orientação de saúde. Descanso também faz parte.</p></section></main>'+nav()}
function useIdea(i){const idea=ideaList[i];if(!idea)return;openRecord('meals');const f=$('#record-form');field(f,'category').value=idea.meal;mealMomentManual=true;updateMealMoment(f);mealDraft=ideaItems(idea);mealEditorOpen=false;mealListOpen=true;renderMealDraft();setRecordError('');$('#meal-feedback').textContent='Sugestão inserida. Edite as porções de cada item, se desejar.';}
function meals(){let list=records('meals'),items=list.flatMap(mealItems),summary=mealEnergy(items),k=summary.sum;return subHeader('Refeições','🍓',false)+'<main id="main" class="main">'+dayPicker()+'<section class="panel pink"><div class="row"><div class="grow"><h2>Bora abastecer!</h2><p class="small">Anote o que comeu, sem cobrança.</p></div><span class="iconbig">'+icon('meals')+'</span></div>'+(state.settings.energy?'<div class="divider"></div><div class="summary-number">'+(summary.known?'~'+num(k)+' kcal':'— kcal')+'</div><p class="energy-note">Energia dos itens com estimativa'+(summary.missing?' · '+summary.missing+' alimento(s) sem estimativa':'')+'. Não é uma meta diária.</p>':'')+'<button class="primary wide" style="margin-top:14px" data-add="meals">+ Registrar refeição</button></section><section class="section"><div class="section-head"><h2>O que rolou hoje</h2><span class="tag">'+list.length+' registros</span></div>'+entries(list)+'</section><section class="panel"><h2>Ideias rápidas</h2><p class="small" style="margin:8px 0 12px">Combine alimentos que você gosta e que cabem na sua rotina.</p><button class="secondary wide" data-go="ideas">Ver ideias para refeições</button><button class="secondary wide" style="margin-top:12px" data-go="reference">Consultar base de alimentos</button></section></main>'+nav()}
const workoutIdeas=[
{name:'Caminhada leve',mode:'Caminhada',minutes:15,desc:'3 min de aquecimento, 10 min de caminhada confortável e 2 min desacelerando.'},
{name:'Dança retrô sem saltos',mode:'Dança',minutes:15,desc:'3 min de passos leves, 10 min dançando no seu ritmo e 2 min de volta à calma.'},
{name:'Força: braços e ombros',mode:'Musculação',minutes:15,desc:'Aquecimento leve; flexão na parede, rosca de bíceps com carga leve e elevação lateral confortável. Faça 1–2 séries de 8–12 repetições, com descanso.'},
{name:'Força: pernas e glúteos',mode:'Musculação',minutes:15,desc:'Aquecimento leve; sentar e levantar de cadeira firme, elevação de calcanhar com apoio e abdução de quadril em pé com apoio. Faça 1–2 séries de 8–12 repetições confortáveis.'},
{name:'Pausa de mobilidade',mode:'Yoga / mobilidade',minutes:10,desc:'Movimentos suaves de ombros, tornozelos e braços; respiração tranquila; sem forçar amplitude ou dor.'},
{name:'Cardio: bicicleta leve',mode:'Bicicleta',minutes:20,desc:'4 min de aquecimento, 12 min de pedalada confortável e 4 min desacelerando.'}
];
function workoutSuggestions(){return '<section class="panel"><h2>Inspirações de treino</h2><p class="small">Para registrar uma das 51 atividades específicas novas, escolha a modalidade no formulário. Sugestões para adultos, não prescrição. Adapte ao seu preparo, descanse e não faça exercícios que provoquem dor. Em caso de lesão ou orientação clínica, siga o profissional.</p>'+workoutIdeas.map((x,i)=>'<details class="nutrition-details"><summary>'+esc(x.name)+' · '+x.minutes+' min</summary><p class="small">'+esc(x.desc)+'</p><button type="button" class="secondary wide" data-workout-idea="'+i+'">Preparar registro</button></details>').join('')+'</section>'}
function useWorkoutIdea(i){const x=workoutIdeas[i];if(!x)return;openRecord('workouts');const f=$('#record-form');field(f,'mode').value=x.mode;field(f,'minutes').value=x.minutes;field(f,'note').value=x.name;updateEnergy();}
function workouts(){let list=records('workouts'),n=total('workouts'),known=list.filter(r=>r.energy!=null);return subHeader('Treinos','⚡',false)+'<main id="main" class="main">'+dayPicker()+'<section class="panel" style="background:#ffe0ce"><div class="row"><div class="grow"><h2>Bora se mexer!</h2><p class="small">Seu movimento, seu ritmo.</p><div class="summary-number" style="margin-top:10px">'+mins(n)+'</div><p class="small">'+list.length+' sessões registradas</p></div><span class="iconbig">'+icon('workouts')+'</span></div>'+(state.settings.energy&&known.length?'<p class="energy-note">~'+num(known.reduce((s,r)=>s+r.energy,0))+' kcal estimadas em '+known.length+' sessões. Não representa seu gasto diário total.</p>':'')+'<button class="primary wide" style="margin-top:14px" data-add="workouts">+ Registrar treino</button></section><section class="section"><div class="section-head"><h2>Meus treinos</h2></div>'+entries(list)+'</section><div class="panel"><h2>No seu ritmo</h2><div class="rhythm" style="margin:12px 0"><div class="tag">🌿 Brisa</div><div class="tag">⚡ Clássico</div><div class="tag">🔥 Pegando fogo</div></div><p class="small">Os ritmos representam sua percepção de esforço, não uma meta de intensidade. Descanso também faz parte.</p><p class="small">As calorias são aproximações, não uma pontuação: escolha a atividade específica e confirme se corresponde ao treino.</p></div>'+workoutSuggestions()+'</main>'+nav()}
const historyMetrics={meals:{label:'Alimentação',color:'#ffc7e1',bar:'#ee60a4'},water:{label:'Água',color:'#a1ece6',bar:'#19bfc1'},sleep:{label:'Sono',color:'#dfc7ff',bar:'#a879e8'},workouts:{label:'Treino',color:'#ffe589',bar:'#f0bd34'}};
function historyBounds(period,anchor){
  let d=dateAt(anchor),start=anchor,end=anchor;
  if(period==='week'){start=addDays(anchor,-((d.getDay()+6)%7));end=addDays(start,6)}
  if(period==='month'){start=dateKey(new Date(d.getFullYear(),d.getMonth(),1,12));end=dateKey(new Date(d.getFullYear(),d.getMonth()+1,0,12))}
  return {start,end};
}
function historyDates(period,anchor){const {start,end}=historyBounds(period,anchor),dates=[];for(let d=start;d<=end;d=addDays(d,1))dates.push(d);return dates}
function recordsInDates(dates){const set=new Set(dates.filter(d=>d<=dateKey()));return state.records.filter(r=>set.has(r.date))}
function historyValue(type,list){
  const rec=list.filter(r=>r.type===type),days=new Set(rec.map(r=>r.date)).size;
  if(type==='meals'&&state.settings.energy){const items=rec.flatMap(mealItems),en=mealEnergy(items);return {value:en.known?en.sum:null,count:rec.length,days,missing:en.missing,known:en.known}}
  return {value:rec.length?rec.reduce((sum,r)=>sum+(type==='water'?r.amount:type==='meals'?1:r.minutes),0):null,count:rec.length,days,missing:0};
}
function historyFormat(type,v){return v==null?'—':type==='water'?ml(v):type==='meals'?(state.settings.energy?'~'+num(v)+' kcal':num(v)+' refeição(ões)'):mins(v)}
function historyLabel(period,anchor){let {start,end}=historyBounds(period,anchor);return period==='day'?fmtDate(start,{weekday:'long',day:'numeric',month:'long',year:'numeric'}):period==='month'?fmtDate(start,{month:'long',year:'numeric'}):fmtDate(start)+' — '+fmtDate(end)}
function historyShift(direction){
  const d=dateAt(historyAnchor);let next;
  if(historyPeriod==='month')next=dateKey(new Date(d.getFullYear(),d.getMonth()+direction,1,12));
  else next=addDays(historyAnchor,direction*(historyPeriod==='week'?7:1));
  if(next>dateKey())next=dateKey();
  historyAnchor=next;render();
}
function canHistoryNext(){const {end}=historyBounds(historyPeriod,historyAnchor);return end<dateKey()}
function plural(n,one,many){return n+' '+(n===1?one:many)}
function historyDetail(type,v){
  let pieces=[plural(v.count,...(type==='meals'?['refeição','refeições']:type==='workouts'?['sessão','sessões']:['registro','registros'])),plural(v.days,'dia','dias')+' com registro'];
  if(type==='meals'&&state.settings.energy&&v.missing)pieces.push(plural(v.missing,'alimento','alimentos')+' sem estimativa');
  if((type==='water'||type==='sleep')&&v.days&&v.value!=null)pieces.push('Média por dia registrado: '+(type==='water'?ml(Math.round(v.value/v.days)):mins(Math.round(v.value/v.days))));
  return pieces.join(' · ');
}
function historyChartBins(period,dates){
  if(period==='day'){
    let records=recordsInDates(dates);return Array.from({length:6},(_,i)=>({label:String(i*4).padStart(2,'0')+'h–'+String((i*4+4)%24).padStart(2,'0')+'h',date:dates[0],records:records.filter(r=>{const h=Number((r.time||r.end||'00:00').slice(0,2));return h>=i*4&&h<(i+1)*4}),future:dates[0]>dateKey()}))
  }
  return dates.map(d=>({label:period==='week'?fmtDate(d,{weekday:'short'}).toUpperCase()+' '+d.slice(-2):d.slice(-2),date:d,records:d>dateKey()?[]:state.records.filter(r=>r.date===d),future:d>dateKey()}))
}
function chartIcon(){return '<svg viewBox="0 0 40 40" width="30" height="30" aria-hidden="true" fill="none" stroke="#181437" stroke-width="2.3" stroke-linejoin="round"><path d="M5 5v30h31" stroke-linecap="round"/><rect x="10" y="19" width="6" height="13" rx="1" fill="#fc4298"/><rect x="19" y="7" width="6" height="25" rx="1" fill="#ffe54b"/><rect x="28" y="13" width="6" height="19" rx="1" fill="#6be5e0"/></svg>'}
// Only days with a numeric energy estimate are included in the meal denominator.
function evolutionWeeks(type,anchor=dateKey()){
  const last=historyBounds('week',anchor).start;
  return Array.from({length:4},(_,i)=>{
    const start=addDays(last,(i-3)*7),end=addDays(start,6),limit=anchor<dateKey()?anchor:dateKey();
    const rec=state.records.filter(r=>r.type===type&&r.date>=start&&r.date<=end&&r.date<=limit);
    const recordedDays=new Set(rec.map(r=>r.date));
    const estimated=rec.some(r=>r.approximate===true);
    let days,average,missing=0;
    if(type==='water'){
      days=recordedDays.size;
      average=days?rec.reduce((sum,r)=>sum+r.amount,0)/days:null;
    }else{
      const daily=new Map();
      for(const r of rec){const e=mealEnergy(mealItems(r));missing+=e.missing;if(e.known)daily.set(r.date,(daily.get(r.date)||0)+e.sum)}
      days=daily.size;
      average=days?[...daily.values()].reduce((a,b)=>a+b,0)/days:null;
    }
    return {start,end,days,recordedDays:recordedDays.size,average,missing,estimated,eligible:days>=4,ongoing:end>limit};
  });
}
function renderEvolution(){
  const t=evolutionType,isWater=t==='water',weeks=evolutionWeeks(t),visible=isWater||state.settings.energy;
  const max=Math.max(1,...weeks.filter(w=>w.eligible&&w.average!=null).map(w=>w.average));
  const format=v=>isWater?ml(Math.round(v)):'~'+num(Math.round(v))+' kcal';
  const chart=weeks.map(w=>{
    const value=w.eligible&&w.average!=null?format(w.average):'Dados insuficientes';
    const label=fmtDate(w.start)+' – '+fmtDate(w.end);
    const notes=[w.days+'/7 dias '+(isWater?'com registro':'com estimativa'),w.ongoing?'Semana em andamento':'',w.estimated?'Inclui registro aproximado':'',w.missing?'Estimativa parcial: '+plural(w.missing,'alimento sem calorias','alimentos sem calorias'):'',!isWater&&w.recordedDays>w.days?(w.recordedDays-w.days)+' dia(s) com refeições sem estimativa':''].filter(Boolean);
    const h=w.eligible&&w.average!=null?Math.max(2,w.average/max*100):0;
    return '<div class="evo-column" aria-label="'+esc(label+': '+value+'. '+notes.join('. '))+'"><strong class="evo-value">'+esc(value)+'</strong><div class="evo-track" aria-hidden="true">'+(w.eligible?'<span class="evo-fill '+(isWater?'evo-water':'evo-food')+'" style="height:'+h+'%"></span>':'<span class="evo-empty">—</span>')+'</div><b>'+esc(label)+'</b><small>'+esc(notes.join(' · '))+'</small></div>';
  }).join('');
  const content=visible?'<div class="evo-chart" role="group" aria-label="Evolução semanal: média por dia registrado">'+chart+'</div><p class="small muted">Média dos dias com '+(isWater?'registro de água':'estimativa de calorias')+'. São necessários 4 dias por semana. Sem registro não significa zero.'+(isWater?'':' Refeições esquecidas não são identificadas pelo app; estimativas não são metas.')+'</p>':'<p class="info-callout">As estimativas de energia estão ocultas. Para ver este gráfico, ative “Exibir estimativas de energia” em Mais.</p>';
  return subHeader('Túnel do Tempo','📼',true)+'<main id="main" class="main"><section class="panel evolution-panel"><div class="section-head"><div><h2>Evolução semanal</h2><p class="small muted">Últimas 4 semanas · segunda a domingo</p></div></div><div class="evo-tabs" role="group" aria-label="Indicador de evolução"><button type="button" data-evolution-type="water" aria-pressed="'+isWater+'">💧 Água</button><button type="button" data-evolution-type="meals" aria-pressed="'+(!isWater)+'">🍓 Alimentação</button></div>'+content+'<button type="button" class="secondary wide" data-history-view="summary">Voltar ao resumo</button></section></main>'+nav();
}
function renderHistory(){
  if(historyView==='evolution')return renderEvolution();
  const dates=historyDates(historyPeriod,historyAnchor),list=recordsInDates(dates),metrics=Object.entries(historyMetrics),summary=Object.fromEntries(metrics.map(([t])=>[t,historyValue(t,list)]));
  const titles={day:'Como foi seu dia?',week:'Como foi sua semana?',month:'Como foi seu mês?'};
  const toggle='<button type="button" class="history-toggle" data-history-view="'+(historyView==='summary'?'chart':'summary')+'" aria-label="'+(historyView==='summary'?'Ver gráficos':'Ver resumo')+'">'+chartIcon()+'<span>'+(historyView==='summary'?'Gráfico':'Resumo')+'</span></button>';
  const header=subHeader('Túnel do Tempo','📼',true,toggle);
  let body='<section class="panel history-panel"><button type="button" class="evo-open secondary wide" data-history-view="evolution">📈 Ver evolução semanal</button><div class="history-heading"><h2>'+titles[historyPeriod]+'</h2><p class="small">'+esc(historyLabel(historyPeriod,historyAnchor))+'</p></div>'+
    '<div class="history-toolbar"><button type="button" data-action="prevperiod" aria-label="Período anterior">←</button><div class="period-tabs" role="group" aria-label="Período">'+[['day','Dia'],['week','Semana'],['month','Mês']].map(([p,label])=>'<button type="button" data-period="'+p+'" aria-pressed="'+(historyPeriod===p)+'">'+label+'</button>').join('')+'</div><button type="button" data-action="nextperiod" aria-label="Próximo período" '+(canHistoryNext()?'':'disabled')+'>→</button></div>';
  if(historyView==='summary'){
    body+='<div class="history-summary-grid">'+metrics.map(([type,m])=>{const v=summary[type];return '<button type="button" class="history-stat" style="background:'+m.color+'" data-hist="'+type+'" aria-label="Ver gráfico de '+m.label+'"><span class="mini-icon">'+icon(type)+'</span><strong>'+m.label+'</strong><span class="stat-value">'+historyFormat(type,v.value)+'</span><span class="small">'+esc(historyDetail(type,v))+'</span><span class="stat-link">Ver gráfico ↗</span></button>'}).join('')+'</div>';
    const items=list.filter(r=>r.type==='meals').flatMap(mealItems),stats=[['Proteínas','protein'],['Carboidratos','carbs'],['Gorduras','fat']].map(([label,key])=>[label,nutrientTotal(items,key)]);
    if(state.settings.energy)body+='<div class="panel history-nutrients"><h3>Nutrientes registrados</h3><div class="nutrient-summary">'+stats.map(([label,v])=>'<div><strong>'+label+'</strong><b>'+(v.known?'~'+num(v.sum,1)+' g':'—')+'</b><small>'+v.known+' de '+items.length+' alimentos com valor</small></div>').join('')+'</div></div>';
  }else{
    const t=historyType,m=historyMetrics[t],v=summary[t],bins=historyChartBins(historyPeriod,dates),points=bins.map(bin=>({...bin,value:historyValue(t,bin.records)})),max=Math.max(1,...points.map(x=>x.value.value??0));
    body+='<div class="tabs history-metric-tabs" role="group" aria-label="Indicador">'+metrics.map(([type,m])=>'<button type="button" aria-pressed="'+(type===t)+'" data-hist="'+type+'">'+m.label+'</button>').join('')+'</div><div class="history-graph" style="background:'+m.color+'"><div class="row"><span class="mini-icon">'+icon(t)+'</span><div class="grow"><h3>'+m.label+'</h3><div class="summary-number">'+historyFormat(t,v.value)+'</div><p class="small">'+esc(historyDetail(t,v))+'</p></div></div><div class="history-chart-scroll" role="region" aria-label="Gráfico de '+m.label+' por '+(historyPeriod==='day'?'horário':'dia')+'"><div class="history-chart'+(historyPeriod==='month'?' monthly-chart':'')+'" style="--cols:'+points.length+'">'+points.map(x=>{let val=x.value.value,h=val==null?0:val/max*100;let label=x.future?'Futuro':val==null?(x.value.count?'Sem estimativa':'Sem registro'):historyFormat(t,val);let title=(historyPeriod==='day'?x.label:fmtDate(x.date,{day:'numeric',month:'long'}))+': '+label;return '<button type="button" class="history-bar'+(historyPeriod!=='day'&&x.date===day?' selected':'')+'" '+(x.future?'disabled':'data-day="'+x.date+'"')+' aria-label="'+esc(title)+'"><span class="history-bar-value">'+esc(historyPeriod==='month'&&val!=null?(t==='meals'&&state.settings.energy?num(val):t==='water'?num(val/1000,1):t==='sleep'?num(val/60,1):num(val)):x.future?'·':val==null?'—':historyFormat(t,val))+'</span><span class="barcol"><span class="history-fill'+(val===0?' zero':'')+'" style="height:'+h+'%;background:'+m.bar+'"></span></span><span class="chart-date">'+esc(x.label)+'</span></button>'}).join('')+'</div></div><p class="small muted">'+(historyPeriod==='month'?'Deslize para ver todos os dias. Valores em '+(t==='meals'?(state.settings.energy?'kcal':'refeições'):t==='water'?'litros':t==='sleep'?'horas':'minutos')+'. ':'')+(historyPeriod==='day'?(t==='sleep'?'Sono agrupado pela hora de acordar. ':''):'Toque em uma barra para abrir o dia. ')+ '“—” indica sem registro ou estimativa.'+(historyPeriod==='day'?'':' “·” indica dia futuro.')+'</p></div>';
  }
  body+='<p class="small muted history-foot">Os totais refletem apenas o que foi registrado, não metas ou avaliação de desempenho.</p></section>';
  return header+'<main id="main" class="main">'+body+'</main>'+nav();
}
const eerCoefficients={M:[[753.07,-10.83,6.50,14.10],[581.47,-10.83,8.30,14.94],[1004.82,-10.83,6.52,15.91],[-517.88,-10.83,15.61,19.11]],F:[[584.90,-7.01,5.72,11.71],[575.77,-7.01,6.60,12.14],[710.25,-7.01,6.54,12.34],[511.83,-7.01,9.07,12.56]]};
function energyReference(p){
  if(!p?.energyEligible||!Object.hasOwn(eerCoefficients,p.energySex)||p.activity==null||p.activity==='')return null;
  const age=Number(p.age),h=Number(p.height),w=Number(p.weight),act=Number(p.activity);
  if(!Number.isInteger(age)||age<20||age>100||!Number.isFinite(h)||!Number.isFinite(w)||h<100||h>250||w<25||w>350||!Number.isInteger(act)||act<0||act>3)return null;
  const [c,a,b,d]=eerCoefficients[p.energySex][act];return Math.round((c+a*age+b*h+d*w)/50)*50;
}
function energyProfileFields(p){return '<details class="nutrition-details"><summary>Referência de energia diária (opcional)</summary><p class="small muted">Usa idade, sexo utilizado na equação, altura, peso e atividade; não depende do IMC. Não é meta de emagrecimento.</p><label class="field">Idade (anos)<input name="age" type="number" min="20" max="100" step="1" placeholder="Opcional" value="'+esc(p.age||'')+'"></label><label class="field">Sexo para a equação<select name="energySex"><option value="">Não informar</option><option value="F" '+(p.energySex==='F'?'selected':'')+'>Feminino</option><option value="M" '+(p.energySex==='M'?'selected':'')+'>Masculino</option></select></label><label class="field">Atividade habitual<select name="activity"><option value="">Não informar</option>'+['Inativa','Pouco ativa','Ativa','Muito ativa'].map((t,i)=>'<option value="'+i+'" '+(String(p.activity)===String(i)?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label class="inline-check"><input type="checkbox" name="energyEligible" '+(p.energyEligible?'checked':'')+'> Tenho 20 anos ou mais, não estou gestante ou amamentando e desejo apenas uma referência geral de manutenção.</label><label class="field">Minha intenção<select name="goal">'+opts(['Bem-estar e equilíbrio','Força e massa muscular','Energia e disposição','Não informar'],p.goal||'Não informar')+'</select></label></details>'}
function energyReferencePanel(p){const v=energyReference(p);return '<section class="panel violet"><h2>Conheça seu ritmo!</h2><div class="summary-number" style="margin:10px 0">'+(state.settings.energy&&v!=null?'~'+num(v)+' kcal/dia':'—')+'</div><p class="small">'+(v!=null&&state.settings.energy?'Estimativa populacional de manutenção, arredondada. Não representa uma meta, limite, saldo de calorias ou prescrição.':'Preencha e salve os dados opcionais acima, se quiser consultar a estimativa. Ative a visualização de energia em Mais.')+'</p><p class="small muted" style="margin-top:8px">Equações DRI 2023 para adultos, não adequadas a todas as condições individuais. Em caso de necessidades clínicas ou objetivos específicos, procure orientação profissional. <a href="'+EER_SOURCE+'" target="_blank" rel="noopener">Fonte: NASEM, tabela S-3</a>.</p></section>'}
function profile(){let p=state.profile,bmi=p.adult&&Number(p.height)&&Number(p.weight)?Number(p.weight)/((Number(p.height)/100)**2):null;let range=bmi==null?-1:bmi<18.5?0:bmi<25?1:bmi<30?2:3;return subHeader('Meu perfil','⭐')+'<main id="main" class="main"><section class="panel"><div class="profile-info"><div class="avatar-small">'+avatar(p.avatar)+'</div><div><h2>Ei, '+esc(p.name)+'!</h2><p class="small">Sua identidade retrô</p></div></div><form id="profile-form" class="form" novalidate style="margin-top:16px"><label class="field">Nome ou apelido *<input name="name" maxlength="40" required value="'+esc(p.name)+'"></label><label class="field">Escolha seu avatar'+avGrid(p.avatar)+'</label><input type="hidden" name="avatar" value="'+(Number(p.avatar)||0)+'"><div class="split"><label class="field">Altura (cm)<input name="height" type="number" min="100" max="250" step=".1" value="'+esc(p.height||'')+'" placeholder="Opcional"></label><label class="field">Peso aproximado (kg)<input name="weight" type="number" min="25" max="350" step=".1" value="'+esc(p.weight||'')+'" placeholder="Opcional"></label></div><label class="inline-check"><input name="adult" type="checkbox" '+(p.adult?'checked':'')+'> Tenho 20 anos ou mais e quero consultar a referência de IMC.</label><label class="field">Referência pessoal de água (mL/dia)<input name="waterGoal" type="number" min="100" max="10000" step="50" value="'+esc(p.waterGoal||'')+'" placeholder="Opcional"></label><span class="small muted">Não há uma meta universal de água. Use uma referência adequada à sua rotina e orientação de saúde.</span>'+energyProfileFields(p)+'<button class="primary wide">Salvar perfil</button></form></section><section class="panel violet"><h2>IMC · referência adulta</h2><div class="summary-number" style="margin:12px 0">'+(bmi==null?'—':num(bmi,1)+' kg/m²')+'</div>'+(bmi!=null?'<table class="table"><thead><tr><th>Faixa</th><th>IMC</th></tr></thead><tbody>'+[['Abaixo da faixa de referência','Menor que 18,5'],['Faixa de referência','18,5 a <25'],['Acima da faixa de referência','25 a <30'],['Faixa elevada','30 ou mais']].map(([name,v],i)=>'<tr '+(i===range?'class="highlight"':'')+'><td>'+name+'</td><td>'+esc(v)+'</td></tr>').join('')+'</tbody></table>':'<p class="small">Preencha altura e peso e marque a opção de referência adulta, se quiser.</p>')+'<p class="small muted" style="margin:10px 0">IMC = peso ÷ altura². É uma medida de triagem, não mede massa muscular nem define saúde ou peso ideal. <a href="'+BMI+'" target="_blank" rel="noopener">Fonte: CDC, adultos 20+</a>.</p></section>'+energyReferencePanel(p)+'</main>'+nav()}
function more(){let s=state.settings;return subHeader('Mais','✦',false)+'<main id="main" class="main"><button class="linkrow" data-go="profile"><span class="avatar-small" style="width:52px">'+avatar(state.profile.avatar)+'</span><span class="grow"><strong>'+esc(state.profile.name)+'</strong><br><span class="small">Meu perfil e meus dados</span></span><span>›</span></button><section class="section"><h2 style="margin-bottom:12px">Ajuste sua vibe</h2><div class="panel"><label class="toggle"><span><strong>📼 Sons retrô</strong><br><small>Ploc, tirim e cassete</small></span><input class="switch" type="checkbox" data-setting="sound" '+(s.sound?'checked':'')+'></label><button class="secondary wide" data-action="preview">▶ Ouvir prévia</button><label class="toggle"><span><strong>🔔 Lembretes</strong><br><small>Água e pausas enquanto o app estiver aberto</small></span><input class="switch" type="checkbox" data-setting="notify" '+(s.notify?'checked':'')+'></label><fieldset class="reminder-interval"><legend>Intervalo de lembrete</legend><div class="reminder-options">'+[[30,'30 min'],[60,'1 hora'],[120,'2 horas']].map(([value,label])=>'<label><input type="radio" name="interval" value="'+value+'" '+(s.interval===value?'checked':'')+'><span>'+label+'</span></label>').join('')+'</div></fieldset><label class="toggle"><span><strong>Movimento reduzido</strong><br><small>Sem animações de transição</small></span><input class="switch" type="checkbox" data-setting="motion" '+(s.motion?'checked':'')+'></label><label class="toggle"><span><strong>Exibir estimativas de energia</strong><br><small>Sem metas ou saldo de calorias</small></span><input class="switch" type="checkbox" data-setting="energy" '+(s.energy?'checked':'')+'></label></div></section><section class="stack"><button class="linkrow" data-go="history"><span class="sticker cassette" style="width:43px;height:43px"></span><span class="grow">Túnel do Tempo</span><span>›</span></button><button class="linkrow" data-go="reference"><span>🍎</span><span class="grow">Base de alimentos e referências</span><span>›</span></button></section><section class="section panel"><div class="row"><img class="install-icon" src="assets/icon-192.png" alt=""><div class="grow"><h2>Leve com você</h2><small>App instalável pelo navegador</small></div></div><button class="primary wide" style="margin-top:14px" data-action="install">Instalar app</button></section><section class="panel"><h2>Seus dados são seus</h2><p class="small" style="margin:10px 0">Tudo fica neste navegador, sem conta e sem servidor. Não há sincronização automática. Baixe uma cópia antes de trocar de aparelho ou limpar dados.</p><div class="stack"><button class="secondary" data-action="export">Exportar backup JSON</button><button class="secondary" data-action="import">Importar backup</button><button class="danger" data-action="clear">Apagar dados locais</button></div></section><p class="small muted" style="text-align:center">Bora, Corpitcho! · v0.1.10 · Projeto pessoal</p></main>'+nav()}
function referenceRows(query){return foodMatches(query).map(x=>x.food).map(f=>'<tr><td>'+esc(f[0])+'<small class="muted" style="display:block">'+(f[1]==null?'Sem valor fixo':foodSource(f)+(tbcaRefs[f[0]]?' · '+tbcaRefs[f[0]]:''))+'</small></td><td>'+(f[1]==null?'—':num(f[1]))+'</td><td>'+(f[2]==null?'—':num(f[2],1)+' g')+'</td></tr>').join('')||'<tr><td colspan="3">Nenhum alimento encontrado.</td></tr>'}
function reference(){return subHeader('Base de alimentos','🍎')+'<main id="main" class="main"><section class="panel"><h2>Alimentos da rotina</h2><p class="small muted" style="margin-top:6px">'+foods.length+' opções de alimentos e preparações.</p><label class="field" style="margin-top:12px">Buscar na base<input id="reference-search" placeholder="Ex.: arroz, bife, fruta" autocomplete="off"></label><p class="small" style="margin:10px 0">Exemplos de alimentos da rotina, sem ranking ou alimentos proibidos. Use a tabela para estimar porções, não para limitar a alimentação.</p><table class="table"><thead><tr><th>Alimento</th><th>kcal / 100 g</th><th>Proteína / 100 g</th></tr></thead><tbody id="reference-rows">'+referenceRows('')+'</tbody></table><p class="small muted" style="margin-top:10px">Referências aproximadas para a parte comestível. “—” significa sem valor de referência incluído; registre o valor do rótulo se desejar. Preparo, tamanho e marca podem alterar valores. <a href="'+TACO+'" target="_blank" rel="noopener">TACO, 4ª edição, NEPA/Unicamp</a> e <a href="'+tbca+'" target="_blank" rel="noopener">TBCA (USP/FoRC)</a>. Medidas caseiras são aproximações ajustáveis; as fontes se referem aos valores nutricionais dos preparos especificados.</p><p class="small muted">Farinha de aveia, extrato de soja e amendoim sem sal: rótulos de referência da <a href="https://www.estacaodosgraos.com.br/" target="_blank" rel="noopener">Estação dos Grãos</a>. Linhaça moída: aproximação da semente integral TACO. Mix: cálculo pela proporção 40% aveia, 40% soja, 10% linhaça e 10% amendoim; valores secos e sem acompanhamentos. Confira o rótulo recebido. Para pão torrado, use o peso antes de torrar; valores genéricos não equivalem ao rótulo específico da marca. Polpas e industrializados variam; confira o rótulo. Chia seca: <a href="https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg12.pdf#page=279" target="_blank" rel="noopener">USDA SR28, item 12006</a>.</p></section><section class="panel"><h2>Como calculamos</h2><p class="small" style="margin:10px 0">Alimento: quantidade × peso por medida = peso total; kcal por 100 g × peso total ÷ 100. Você pode informar o valor do rótulo para a porção consumida.</p><p class="small">Treino: quando uma atividade de referência puder ser escolhida, MET × 3,5 × peso (kg) ÷ 200 × minutos. É uma estimativa bruta, não medição individual. <a href="'+MET+'" target="_blank" rel="noopener">Compendium of Physical Activities (2024)</a>.</p><p class="small" style="margin-top:10px">Sono: diferença entre os horários informados, considerando a virada do dia. Não mede qualidade do sono ou despertares.</p></section></main>'+nav()}
function onboard(){let content=step===1?'<h2>Ei, estrela!</h2><p>Como posso te chamar?</p><form id="onboard-form" class="form" novalidate><label class="field">Seu nome ou apelido *<input name="name" value="'+esc(draft.name)+'" placeholder="Ex.: Bi" maxlength="40" required autocomplete="given-name"></label><button class="primary wide">Bora lá!</button></form>':step===2?'<h2>Vamos nos conhecer?</h2><p>No seu ritmo, vamos cuidar do seu corpitcho. Vamos criar massa, ter energia e descobrir nossa própria trilha!</p><form id="onboard-form" class="form" novalidate><label class="field">Altura (cm)<input name="height" type="number" min="100" max="250" step=".1" placeholder="Opcional" value="'+esc(draft.height)+'"></label><label class="field">Peso aproximado (kg)<input name="weight" type="number" min="25" max="350" step=".1" placeholder="Opcional" value="'+esc(draft.weight)+'"></label><label class="inline-check"><input type="checkbox" name="adult" '+(draft.adult?'checked':'')+'> Tenho 20 anos ou mais e quero consultar IMC.</label><label class="field">Referência pessoal de água (mL/dia)<input name="waterGoal" type="number" min="100" max="10000" step="50" placeholder="Opcional" value="'+esc(draft.waterGoal)+'"></label><div class="onboard-actions"><button type="button" class="secondary" data-action="onback">Voltar</button><button class="primary">Continuar</button></div><button type="button" class="ghost" data-action="onskip">Preencher depois</button></form>':'<h2>Qual sua vibe?</h2><p>Escolha sua carinha anos 80, estrela!</p><form id="onboard-form" class="form" novalidate>'+avGrid(draft.avatar)+'<input type="hidden" name="avatar" value="'+draft.avatar+'"><div class="onboard-actions"><button type="button" class="secondary" data-action="onback">Voltar</button><button class="primary">Bora, Corpitcho!</button></div><p class="small muted">Seus dados ficam neste aparelho. Você pode editar tudo em Mais.</p></form>';return hero()+'<main id="main" class="onboard"><div class="steps" aria-label="Etapa '+step+' de 3">'+[1,2,3].map(n=>'<i class="step-dot '+(n<=step?'on':'')+'"></i>').join('')+'</div><section class="onboard-card">'+content+'</section></main>'}
function render(scroll=false,transition=''){
  document.body.classList.toggle('reduce-motion',!!state.settings.motion);
  app.classList.remove('transition-forward','transition-back','transition-history','cue-water','cue-workout');
  app.innerHTML=state.profile?({today,meals,workouts,more,history:renderHistory,profile,reference,ideas}[page]||today)():onboard();
  if(transition)app.classList.add('transition-'+transition);
  if(!storageOK)app.insertAdjacentHTML('afterbegin','<p class="info-callout">Armazenamento local indisponível. Use o backup para preservar seus registros.</p>');
  else if(state.profile&&!/^https?:$/.test(location.protocol)&&page==='today')app.insertAdjacentHTML('afterbegin','<p class="info-callout storage-tip">Prévia local: seus registros podem não persistir ao fechar o arquivo. <button type="button" class="text-button" data-action="export">Exportar backup</button></p>');
  if(scroll)window.scrollTo(0,0);
}
function go(p){
  if(!state.profile||!allPages.includes(p))return;
  if(p===page){return}
  routeStack.push(page);if(p==='history')historyAnchor=day;page=p;play(p==='history'?'cassette':'tap');render(true,p==='history'?'history':'forward');historyPush(p);
}
function historyPush(p){try{globalThis.history.pushState({corpitcho:true,page:p,trail:[...routeStack]},'', '#'+p)}catch(e){}}
function historyReplace(p){try{globalThis.history.replaceState({corpitcho:true,page:p,trail:[...routeStack]},'', '#'+p)}catch(e){}}
function goBack(){
  if(routeStack.length&&globalThis.history?.state?.corpitcho&&globalThis.history.state.trail?.length===routeStack.length){
    globalThis.history.back();return;
  }
  page=routeStack.pop()||'today';play('back');render(true,'back');historyReplace(page);
}
function handlePop(e){
  if(sheet.open)dismiss(true);
  if(!state.profile)return;
  const newPage=allPages.includes(location.hash.slice(1))?location.hash.slice(1):'today';
  const oldDepth=routeStack.length;
  const nextTrail=e.state?.corpitcho&&Array.isArray(e.state.trail)?e.state.trail.filter(p=>allPages.includes(p)):[];
  const direction=nextTrail.length>oldDepth?(newPage==='history'?'history':'forward'):'back';
  page=newPage;routeStack=nextTrail;play(direction==='back'?'back':direction==='history'?'cassette':'tap');render(true,direction);
}
function showToast(message,undo=null){clearTimeout(toastTimer);undoAction=undo;$('#toast').innerHTML='<span>'+esc(message)+'</span>'+(undo?'<button data-action="undo">Desfazer</button>':'');$('#toast').classList.add('show');toastTimer=setTimeout(()=>{$('#toast').classList.remove('show');undoAction=null},6500)}
function play(kind,force=false){if(!force&&!state.settings.sound)return;try{audioContext=audioContext||new (window.AudioContext||window.webkitAudioContext)();audioContext.resume();const sequences={tap:[[450,.06,'square']],back:[[460,.05,'square'],[310,.075,'triangle']],pop:[[400,.045,'triangle'],[670,.07,'triangle']],add:[[740,.045,'sine'],[990,.07,'triangle']],water:[[480,.08,'sine'],[710,.08,'sine']],save:[[523,.075,'triangle'],[659,.075,'triangle'],[784,.12,'triangle']],cassette:[[250,.08,'square'],[370,.06,'square'],[560,.12,'triangle']],preview:[[523,.10,'square'],[659,.1,'triangle'],[784,.10,'square'],[1047,.18,'triangle']]};let t=audioContext.currentTime;for(const [f,d,w] of sequences[kind]||sequences.tap){let o=audioContext.createOscillator(),g=audioContext.createGain();o.type=w;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.045,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(audioContext.destination);o.start(t);o.stop(t+d+.01);t+=d+.025}}catch(e){}}
function formSnapshot(){let f=sheet.querySelector('form');return f?JSON.stringify({fields:[...new FormData(f)],items:f.dataset.type==='meals'?mealDraft:undefined,search:f.dataset.type==='meals'&&foodSearchAwaiting?$('#food-search')?.value:undefined}):''}
function dismiss(force=false){if(!force&&closeDirty&&formSnapshot()!==sheetInitial&&!confirm('Descartar as alterações deste registro?'))return;closeDirty=false;if(sheet.open)sheet.close()}
function openDialog(title,html,dirty=true){if(sheet.open)sheet.close();sheet.innerHTML='<div class="dialog-head"><h2 id="sheet-title">'+esc(title)+'</h2><button type="button" data-action="close" aria-label="Fechar">✕</button></div><div class="dialog-inner">'+html+'</div>';sheet.showModal();play('pop');closeDirty=dirty;sheetInitial=formSnapshot()}
function openRecordList(type){const list=records(type);openDialog('Registros de '+({water:'água',meals:'alimentação',workouts:'treino',sleep:'sono'}[type]),'<p class="small muted" style="margin-bottom:12px">'+fmtDate(day,{day:'numeric',month:'long',year:'numeric'})+' · '+list.length+' registro(s)</p>'+entries(list,true)+'<button type="button" class="primary wide" style="margin-top:14px" data-add="'+type+'">+ '+({water:'Água',meals:'Refeição',workouts:'Treino',sleep:'Sono'}[type])+'</button>',false)}
function common(r,type){return '<div class="split"><label class="field">Data *<input type="date" name="date" value="'+esc(r.date||day)+'" max="'+dateKey()+'" required></label>'+(type!=='sleep'?'<label class="field">Hora *<input type="time" name="time" value="'+esc(r.time||timeNow())+'" required></label>':'')+'</div>'}
function deleteBtn(r){return r.id?'<button type="button" class="danger wide" data-delete="'+esc(r.id)+'">Excluir registro</button>':''}
function opts(values,selected){return values.map(v=>'<option '+(v===selected?'selected':'')+'>'+esc(v)+'</option>').join('')}
const mealMoments=['Café da manhã','Almoço','Lanche','Jantar','Ceia','Outro'];
const mealFoodIdeas={
 'Café da manhã':[['Ovo mexido','Ovo mexido sem óleo'],['Pão','Pão de forma branco'],['Cuscuz','Cuscuz de milho cozido com sal']],
 'Almoço':[['Arroz','Arroz branco cozido'],['Feijão','Feijão carioca cozido'],['Frango','Peito de frango sem pele grelhado']],
 'Lanche':[['Banana','Banana-prata crua'],['Iogurte','Iogurte natural'],['Aveia','Aveia em flocos']],
 'Jantar':[['Macarrão','Macarrão de trigo cozido sem óleo'],['Frango','Peito de frango sem pele grelhado'],['Wrap','Wrap / Rap10']],
 'Ceia':[['Mamão','Mamão Formosa cru'],['Leite','Leite integral UHT'],['Iogurte','Iogurte natural']],
 'Outro':[]
};
function mealMomentFromTime(time){
 const m=/^([01]\d|2[0-3]):([0-5]\d)$/.exec(String(time||''));
 if(!m)return null;
 const t=Number(m[1])*60+Number(m[2]);
 return t<300||t>=1320?'Ceia':t<600?'Café da manhã':t<690?'Lanche':t<870?'Almoço':t<1080?'Lanche':'Jantar';
}
function updateMealSuggestions(f){
 if(f?.dataset.type!=='meals')return;
 const category=f.elements.namedItem('category')?.value,box=$('#meal-suggestions');
 if(!box)return;
 const items=(mealFoodIdeas[category]||[]).map(([label,name])=>[label,foods.findIndex(x=>x[0]===name)]).filter(x=>x[1]>=0);
 const filled=foodSearchAwaiting||!!f.elements.namedItem('name')?.value.trim()||mealEditing>=0;
 box.hidden=filled||!items.length;
 box.innerHTML=items.length?'<p class="small muted">Sugestões para '+esc(category.toLowerCase())+' (opcional)</p><div class="meal-suggestion-chips">'+items.map(([label,index])=>'<button type="button" data-food="'+index+'" aria-label="Selecionar '+esc(foods[index][0])+'">'+esc(label)+'</button>').join('')+'</div>':'';
}
function updateMealMoment(f,manual=false){
 if(f?.dataset.type!=='meals')return;
 if(manual)mealMomentManual=true;
 const c=f.elements.namedItem('category'),suggested=mealMomentFromTime(f.elements.namedItem('time')?.value);
 if(!c)return;
 if(!mealMomentManual&&suggested)c.value=suggested;
 const hint=$('#meal-moment-hint');
 if(hint)hint.textContent=mealMomentManual?'Momento escolhido por você.':suggested?'Sugestão pelo horário. Você pode alterar.':'Escolha o momento da refeição.';
 updateMealSuggestions(f);
}
function openRecord(type,edit){const r=edit||{type,date:day};let fields='';if(type==='water'){fields='<p>Hidrata, estrela! 💧</p><div class="chips"><button type="button" data-water="150">150 mL</button><button type="button" data-water="250">250 mL</button><button type="button" data-water="500">500 mL</button></div><label class="field">Quantidade (mL) *<input name="amount" type="number" min="1" max="3000" step="1" value="'+esc(r.amount||250)+'" required></label>'+common(r,type);}
else if(type==='meals'){
  mealDraft=edit?mealItems(r):[];mealEditing=-1;mealRemoved=null;mealEditorOpen=!mealDraft.length;mealListOpen=false;mealConfirmed=-1;mealConfirmation="";foodSearchAwaiting=false;mealMomentManual=!!edit;
  const mealTime=r.time||timeNow();
  fields=common({...r,time:mealTime},type)+'<label class="field">Momento<select name="category" aria-describedby="meal-moment-hint">'+opts(mealMoments,r.category||mealMomentFromTime(mealTime)||'Outro')+'</select><span class="small muted meal-moment-hint" id="meal-moment-hint">'+(edit?'Momento mantido do registro.':'Sugestão pelo horário. Você pode alterar.')+'</span></label>'+
    '<section class="meal-items-panel"><div class="section-head"><h3>Alimentos da refeição</h3><span class="tag" id="meal-count">0 alimentos</span></div><div id="meal-confirmation" class="meal-confirmation" tabindex="-1" hidden></div><p id="meal-feedback" class="visually-hidden" role="status" aria-live="polite"></p><button type="button" id="meal-list-toggle" class="meal-list-toggle wide" data-action="meal-list-toggle" aria-controls="meal-items" aria-expanded="false" hidden></button><div id="meal-items" hidden></div><p id="meal-limit" class="meal-limit small" hidden></p><p id="meal-total" class="meal-total" aria-live="polite"></p><div id="meal-removed" class="meal-removed" hidden></div><button type="button" class="secondary wide meal-next" id="meal-next" data-action="meal-next" hidden>+ Adicionar outro alimento</button></section>'+
    '<section class="meal-editor" id="meal-editor"><h3 id="meal-editor-title">Adicionar alimento</h3>'+
    '<label class="field">Buscar alimento<input id="food-search" maxlength="120" placeholder="Ex.: ovo, pão, torrada" autocomplete="off"></label><div id="meal-suggestions" class="meal-suggestions" hidden></div><div id="food-results" class="food-list" aria-label="Alimentos encontrados" hidden></div><p id="food-selected" class="food-selected" role="status" aria-live="polite" hidden></p>'+
    '<label class="field">Alimento ou prato *<input name="name" maxlength="120" placeholder="Ex.: ovo mexido"></label><div class="split"><div class="qty-field"><label for="meal-qty">Quantidade aproximada</label><div class="qty-stepper"><button type="button" data-qty-step="-1" aria-label="Diminuir quantidade">−</button><input id="meal-qty" name="qty" type="number" min=".1" max="9999" step=".1" placeholder="Ex.: 2"><button type="button" data-qty-step="1" aria-label="Aumentar quantidade">+</button></div></div><label class="field">Medida<select name="unit">'+opts(units,'g')+'</select></label></div>'+
    '<div id="measure-weight" hidden><label class="field" id="weight-label">Gramas por medida (aprox.)<input name="gramsPerUnit" type="number" min=".01" max="9999" step=".01" placeholder="Ex.: 100"></label><p class="energy-note" style="margin-top:4px">Peso aproximado por medida; pode ajustar.</p></div><input type="hidden" name="foodIndex" value=""><label class="field">Energia estimada da porção (kcal, opcional)<input name="kcal" type="number" min="0" max="10000" step="1" placeholder="Informe pelo rótulo ou deixe em branco"></label><span id="food-hint" class="energy-note">Algumas preparações variam. Registre sem estimativa se preferir.</span><details class="nutrition-details"><summary>Proteínas, carboidratos e gorduras (opcional)</summary><p class="small muted">Valores da porção consumida. Proteína pode vir da base; os demais, do rótulo ou receita.</p><div class="split nutrient-fields"><label class="field">Proteínas (g)<input name="protein" type="number" min="0" max="9999" step=".1" placeholder="—"></label><label class="field">Carboidratos (g)<input name="carbs" type="number" min="0" max="9999" step=".1" placeholder="—"></label><label class="field">Gorduras (g)<input name="fat" type="number" min="0" max="9999" step=".1" placeholder="—"></label></div></details>'+
    '<div class="meal-editor-actions"><button type="button" class="secondary" data-action="meal-cancel" id="meal-cancel" hidden>Cancelar edição</button></div></section>'+
    '<details class="nutrition-details meal-extra-notes"><summary>Ocasião e observação (opcional)</summary><label class="field">Ocasião (opcional)<input name="occasion" maxlength="60" placeholder="Ex.: Natal, aniversário, almoço em família" value="'+esc(r.occasion||'')+'"></label><label class="field">Observação da refeição<textarea name="note" maxlength="240" placeholder="Como preparei, se quiser">'+esc(r.note||'')+'</textarea></label></details>';
}
else if(type==='workouts'){fields=common(r,type)+'<label class="field">Modalidade<select name="mode">'+modeOptions(r.mode||'Musculação')+'</select></label><label class="field">Duração (minutos) *<input name="minutes" type="number" min="1" max="1440" required value="'+esc(r.minutes||'')+'" placeholder="Ex.: 20"></label><label class="field">Qual foi seu ritmo?</label><div class="rhythm" role="group" aria-label="Ritmo percebido">'+rhythms.map((v,i)=>'<button type="button" data-rhythm="'+i+'" aria-pressed="'+((r.rhythm||'Clássico')===v)+'"><b>'+['🌿','⚡','🔥'][i]+'</b>'+v+'</button>').join('')+'</div><input type="hidden" name="rhythm" value="'+esc(r.rhythm||'Clássico')+'"><label class="field">Observações<textarea name="note" maxlength="240" placeholder="Ex.: treino de pernas, pausa na metade">'+esc(r.note||'')+'</textarea></label><label class="field">Estimativa de energia<select name="energyMethod"><option value="none">Não calcular</option><option value="reference" '+(r.energyMethod==='reference'?'selected':'')+'>Usar atividade de referência (se disponível)</option><option value="manual" '+(r.energyMethod==='manual'?'selected':'')+'>Informar valor do aparelho</option></select></label><div id="energy-fields"></div>';}
else{fields='<p>Hora de recarregar! Registre a noite pelo dia em que acordou.</p>'+common(r,type)+'<div class="split"><label class="field">Hora de dormir *<input type="time" name="start" value="'+esc(r.start||'23:00')+'" required></label><label class="field">Hora de acordar *<input type="time" name="end" value="'+esc(r.end||'07:00')+'" required></label></div><div class="panel tint"><strong id="sleep-estimate">—</strong><p class="small">Tempo estimado entre os horários, sem medir despertares.</p></div><label class="field">Observação<textarea name="note" maxlength="240" placeholder="Como foi seu descanso?">'+esc(r.note||'')+'</textarea></label>';}
openDialog((edit?'Editar ':'Registrar ')+({water:'água',meals:'refeição',workouts:'treino',sleep:'sono'}[type]),'<form id="record-form" class="form" novalidate data-type="'+type+'"><input type="hidden" name="recordId" value="'+esc(r.id||'')+'">'+fields+'<label class="inline-check approximate-check"><input type="checkbox" name="approximate" '+(r.approximate?'checked':'')+'> <span>Este registro é aproximado<br><small>Para valores que você lembra ou estima.</small></span></label><div class="record-actions"><p id="record-error" class="record-error" role="alert" hidden></p>'+(type==='meals'?'<div class="meal-footer-actions"><button type="button" class="primary wide" data-action="meal-add" id="meal-add">+ Adicionar alimento</button>':'')+'<button type="submit" class="primary wide"'+(type==='meals'?' id="meal-save"':'')+'>Salvar '+({water:'água',meals:'refeição',workouts:'treino',sleep:'sono'}[type])+'</button>'+ (type==='meals'?'</div>':'')+'</div>'+deleteBtn(r)+'</form>');
if(type==='meals'){updateMealMoment($('#record-form'));renderMealDraft()}if(type==='water'){updateWaterPreset()}if(type==='sleep'){updateSleep()}if(type==='workouts'){updateEnergy(r.energy??'');if(r.energyMethod==='reference'&&r.energy!=null&&$('#record-form').elements.namedItem('matchMET'))field($('#record-form'),'matchMET').checked=true}sheetInitial=formSnapshot()}
function sleepMinutes(a,b){if(!a||!b)return 0;let t=s=>Number(s.split(':')[0])*60+Number(s.split(':')[1]);return (t(b)-t(a)+1440)%1440}
function updateSleep(){let f=$('#record-form');if(!f)return;let a=field(f,'start')?.value,b=field(f,'end')?.value;let m=sleepMinutes(a,b);if($('#sleep-estimate'))$('#sleep-estimate').textContent=m?mins(m)+' de sono estimado':'Escolha horários diferentes'}
function workoutKcal(mode,kg,minutes){const met=metRefs[mode]?.met;return met&&Number.isFinite(kg)&&kg>0&&Number.isFinite(minutes)&&minutes>0&&minutes<=1440?Math.round(met*3.5*kg/200*minutes):null}
function updateWorkoutEstimate(){const f=$('#record-form'),out=$('#workout-estimate');if(!f||!out)return;const n=workoutKcal(field(f,'mode').value,Number(state.profile.weight),Number(field(f,'minutes').value));out.textContent=n!=null&&state.settings.energy?'Prévia: ~'+num(n)+' kcal (estimativa bruta)':'Informe duração e peso válidos para estimar.';out.hidden=!state.settings.energy;}
function updateEnergy(manual=''){let f=$('#record-form'),box=$('#energy-fields');if(!f||!box)return;let m=field(f,'energyMethod').value,ref=metRefs[field(f,'mode').value],weight=Number(state.profile.weight);if(m==='manual'){box.innerHTML='<label class="field">Valor informado (kcal) *<input name="energy" type="number" min="0" max="10000" value="'+esc(manual)+'" required></label><p class="energy-note">Estimativa do aparelho, não uma medição exata.</p>'}else if(m==='reference'){box.innerHTML=ref&&Number.isFinite(weight)&&weight>0?'<p class="info-callout">Referência: '+esc(ref.label)+' · '+num(ref.met,1)+' MET. Use apenas se corresponder ao treino realizado. A percepção de ritmo não altera automaticamente o MET.</p><p class="energy-note" id="workout-estimate" role="status" aria-live="polite"></p><label class="inline-check"><input type="checkbox" name="matchMET" required> Esta atividade de referência corresponde ao meu treino.</label>':'<p class="info-callout">Sem uma referência compatível ou peso disponível. Se desejar, informe manualmente o valor do aparelho.</p>'}else box.innerHTML='';if(m==='reference'&&ref&&Number.isFinite(weight)&&weight>0)updateWorkoutEstimate();}
function foodNorm(value){return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function foodMatches(query){
  const q=foodNorm(query),words=q?q.split(/\s+/):[];
  if(!words.length)return foods.map((food,index)=>({food,index,rank:0}));
  const tokens=v=>foodNorm(v).split(' ');
  const exact=(w,list)=>list.some(t=>t===w||(w.endsWith('s')&&t===w.slice(0,-1))||(t.endsWith('s')&&t.slice(0,-1)===w));
  const prefix=(w,list)=>list.some(t=>t.startsWith(w)||(w.endsWith('s')&&t.startsWith(w.slice(0,-1))));
  return foods.map((food,index)=>{
    const name=foodNorm(food[0]),nt=tokens(name),aliases=tokens(food[6]),all=[...nt,...aliases];
    let rank=Infinity;
    if(name===q)rank=0;
    else if(words.every(w=>exact(w,nt)))rank=name.startsWith(q+' ')?1:2;
    else if(words.every(w=>prefix(w,nt)))rank=3;
    else if(words.every(w=>exact(w,all)))rank=4;
    else if(words.every(w=>prefix(w,all)))rank=5;
    return {food,index,rank};
  }).filter(x=>Number.isFinite(x.rank)).sort((a,b)=>a.rank-b.rank||a.index-b.index);
}
function showFoods(q){
  const box=$('#food-results');if(!box)return;
  const query=q.trim();if(!query){box.hidden=true;box.innerHTML='';return}
  box.hidden=false;
  const matches=foodNorm(query)?foodMatches(query):[],custom='<button class="food-choice food-custom" type="button" data-action="food-custom">＋ Usar “'+esc(query.slice(0,120))+'” como alimento personalizado<span>Você pode informar a porção e os valores, se desejar.</span></button>';
  const row=({food:x,index:i})=>'<button class="food-choice" type="button" data-food="'+i+'">'+esc(x[0])+'<span>'+esc(x[3])+(x[1]==null?' · valor opcional':' · '+x[1]+' kcal/100 g · '+foodSource(x))+'</span></button>';
  const direct=matches.filter(x=>x.rank<4),related=matches.filter(x=>x.rank>=4);
  box.innerHTML=(direct.length?direct.map(row).join(''):'<p class="small muted food-empty">Nenhuma correspondência direta.</p>')+custom+(related.length?'<p class="small muted food-related">Receitas e resultados relacionados</p>'+related.map(row).join(''):'');
}
function selectCustomFood(){
  const f=$('#record-form'),search=$('#food-search'),name=search?.value.trim().slice(0,120);
  if(!f||!name)return;
  field(f,'name').value=name;field(f,'qty').value='';field(f,'foodIndex').value='';field(f,'unit').value='g';field(f,'gramsPerUnit').value='';field(f,'kcal').value='';for(const k of ['protein','carbs','fat'])setOptional(f,k,'');
  foodSearchAwaiting=false;configureWeight(f);updateMealSuggestions(f);$('#food-results').hidden=true;$('#food-selected').hidden=false;$('#food-selected').textContent='✓ Alimento personalizado: '+name;$('#food-hint').textContent='Informe uma porção e os valores do rótulo, se desejar.';clearFoodErrors(f);setRecordError('');focusInvalidControl(field(f,'qty'));
}
function field(f,name){const control=f?.elements.namedItem(name);if(!control)throw new Error('Campo indisponível: '+name);return control}
const fieldErrors=new WeakMap();let validationId=0;
const fieldNames={name:'nome ou apelido',date:'data',time:'hora',amount:'quantidade de água',qty:'quantidade',gramsPerUnit:'peso por medida',kcal:'energia da porção',protein:'proteínas',carbs:'carboidratos',fat:'gorduras',minutes:'duração',start:'hora de dormir',end:'hora de acordar',energy:'energia',height:'altura',weight:'peso',age:'idade',waterGoal:'referência de água',matchMET:'atividade de referência'};
function inputLabel(control){return fieldNames[control.name]||'valor'}
function nativeFieldIssue(c){
  const v=c.validity;if(!v||c.willValidate===false)return '';
  const name=inputLabel(c);
  if(v.badInput)return 'Informe um valor válido para '+name+'.';
  if(v.valueMissing)return c.type==='checkbox'?'Confirme esta opção para continuar.':'Informe '+name+'.';
  if(v.rangeUnderflow||v.rangeOverflow){
    if(c.type==='date')return 'Escolha uma data válida até hoje.';
    return 'Informe '+name+' entre '+c.min+' e '+c.max+'.';
  }
  if(v.stepMismatch)return 'Confira o intervalo permitido para '+name+' (passo '+c.step+').';
  if(v.tooLong)return 'Use até '+c.maxLength+' caracteres.';
  return v.valid?'':'Confira '+name+'.';
}
function focusInvalidControl(c){
  if(!c)return;
  let details=c.closest?.('details:not([open])');while(details){details.open=true;details=details.parentElement?.closest('details:not([open])')}
  c.focus?.({preventScroll:true});
  c.scrollIntoView?.({block:'center',behavior:state.settings.motion||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function clearFieldError(c){
  if(!c)return;const old=fieldErrors.get(c);if(!old)return;
  old.node?.remove?.();c.removeAttribute?.('aria-invalid');
  if(old.described)c.setAttribute?.('aria-describedby',old.described);else c.removeAttribute?.('aria-describedby');
  c.classList?.remove('field-invalid');fieldErrors.delete(c);
}
function markFieldError(c,message,focus=true){
  if(!c)return false;clearFieldError(c);const id='field-error-'+(++validationId),described=c.getAttribute?.('aria-describedby')||'';
  const node=document.createElement?.('span');
  if(node){node.id=id;node.className='field-inline-error';node.setAttribute('role','alert');node.textContent='⚠ '+message;const group=c.closest?.('label.field,.qty-field,.inline-check');if(group)group.append(node);else c.insertAdjacentElement?.('afterend',node);}
  c.setAttribute?.('aria-invalid','true');c.setAttribute?.('aria-describedby',[described,id].filter(Boolean).join(' '));c.classList?.add('field-invalid');
  fieldErrors.set(c,{node,described,message});if(focus)focusInvalidControl(c);return false;
}
function getControl(f,name){return name==='food-search'?$('#food-search'):f?.elements.namedItem(name)}
function clearFoodErrors(f){for(const name of ['food-search','name','qty','gramsPerUnit','kcal','protein','carbs','fat'])clearFieldError(getControl(f,name))}
function correctField(c){
  if(!c||!fieldErrors.has(c))return;
  const f=c.form;const custom=c.id==='food-search'?foodSearchAwaiting: c.name==='name'?!String(c.value).trim():c.name==='end'&&f?.dataset.type==='sleep'?f.elements.namedItem('start')?.value===c.value:false;
  if(!nativeFieldIssue(c)&&!custom&&String(c.value??'').trim()!=='')clearFieldError(c);
  else if(!nativeFieldIssue(c)&&!custom&&!c.required&&c.name!=='name'&&c.id!=='food-search')clearFieldError(c);
}
function validateControls(f,onlyEditor=false){
  let first=null;
  const controls=onlyEditor?f.querySelectorAll('.meal-editor input,.meal-editor select,.meal-editor textarea'):f.querySelectorAll('input,select,textarea');
  for(const c of controls){
    if(c.type==='hidden'||c.disabled)continue;
    if(!onlyEditor&&f.dataset.type==='meals'&&!mealEditorOpen&&c.closest?.('.meal-editor'))continue;
    const message=nativeFieldIssue(c)||((f.getAttribute('id')!=='record-form'&&c.name==='name'&&!String(c.value).trim())?'Informe seu nome ou apelido.':'');
    if(message){markFieldError(c,message,false);if(!first)first=c}
    else if(c.name!=='name'&&c.id!=='food-search'&&c.name!=='end')clearFieldError(c);
  }
  if(first){focusInvalidControl(first);return false}return true;
}
function setRecordError(message,name){
  const box=$('#record-error');
  if(name){const c=getControl($('#record-form'),name);if(c){if(box){box.hidden=true;box.textContent=''}return markFieldError(c,message)}}
  if(box){box.hidden=!message;box.textContent=message;if(message)box.scrollIntoView?.({block:'nearest'})}else if(message)showToast(message);
}
function selectFood(index){
  const f=$('#record-form'),food=foods[Number(index)];if(!f||!food)return;
  field(f,'name').value=food[0];field(f,'foodIndex').value=String(index);field(f,'unit').value=food[5]||'g';field(f,'qty').value=food[4];field(f,'kcal').value='';setOptional(f,'protein','');setOptional(f,'carbs','');setOptional(f,'fat','');configureWeight(f,true);
  $('#food-search').value=food[0];foodSearchAwaiting=false;updateMealSuggestions(f);$('#food-results').hidden=true;clearFoodErrors(f);
  const feedback=$('#food-selected');if(feedback){feedback.hidden=false;feedback.textContent='✓ Selecionado: '+food[0];}
  calcFood();setRecordError('');play('tap');focusInvalidControl(field(f,'qty'));
}
function updateWaterPreset(){
  const f=$('#record-form');if(!f||f.dataset.type!=='water')return;
  const value=field(f,'amount').value;
  f.querySelectorAll('[data-water]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.water===value)));
}
function selectedFood(f){const i=field(f,'foodIndex').value;return i===''?null:foods[Number(i)]||null}
function configureWeight(f,reset=false){
  const unit=field(f,'unit').value,box=$('#measure-weight'),w=field(f,'gramsPerUnit');
  if(box)box.hidden=unit==='g';if(reset)w.value=unit==='g'?'':perMeasure(selectedFood(f),unit)??'';
}
function setOptional(f,k,v){const c=f.elements.namedItem(k);if(c)c.value=v??''}
function calcFood(){
  const f=$('#record-form');if(!f||f.dataset.type!=='meals')return;
  const food=selectedFood(f),qty=Number(field(f,'qty').value),unit=field(f,'unit').value,per=unit==='g'?1:Number(field(f,'gramsPerUnit').value),weight=qty*per;
  const hint=$('#food-hint');
  if(food){setOptional(f,'protein',food[2]!=null&&weight>0?Math.round(food[2]*weight/10)/10:'');setOptional(f,'carbs','');setOptional(f,'fat','')}
  if(!food){hint.textContent=weight>0?'Porção aproximada: '+num(weight,1)+' g. Informe as kcal pelo rótulo, se desejar.':'Alimento personalizado. Informe o peso ou o valor pelo rótulo, se desejar.';return}
  if(food[1]==null){field(f,'kcal').value='';hint.textContent='O preparo ou a marca variam. Informe pelo rótulo, se desejar.';return}
  if(qty>0&&per>0&&Number.isFinite(weight)){field(f,'kcal').value=Math.round(food[1]*weight/100);hint.textContent='≈ '+num(weight,1)+' g · '+foodSource(food)+' ('+num(food[1])+' kcal/100 g). Estimativa ajustável.'}
  else{field(f,'kcal').value='';hint.textContent='Informe a quantidade e, nas medidas caseiras, o peso aproximado por medida.'}
}
function mealItemCard(x,i,confirmed=false){
  return '<div class="meal-item'+(i===mealEditing?' editing':'')+(confirmed?' confirmed-item':'')+'"><div class="grow">'+(confirmed?'<span class="meal-confirm-label">✓ '+esc(mealConfirmation)+'</span>':'')+'<strong>'+esc(x.name)+'</strong><small>'+esc(itemPortion(x))+(state.settings.energy&&x.kcal!=null?' · ~'+num(x.kcal)+' kcal':'')+'</small></div><button type="button" class="meal-item-action" data-meal-edit="'+i+'" aria-label="Editar '+esc(x.name)+'">✎</button><button type="button" class="meal-item-action" data-meal-remove="'+i+'" aria-label="Remover '+esc(x.name)+'">×</button></div>';
}
function focusMealControl(selector){
  const el=$(selector);if(!el||el.hidden)return;
  el.focus?.({preventScroll:true});
  el.scrollIntoView?.({block:'center',behavior:state.settings.motion||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
function renderMealDraft(){
  const box=$('#meal-items');if(!box)return;
  const count=mealDraft.length,limit=$('#meal-limit');$('#meal-count').textContent=count<=MEAL_LIMIT?count+' / '+MEAL_LIMIT+' alimentos':count+' alimentos';
  limit.hidden=count<MEAL_LIMIT;limit.textContent=count>MEAL_LIMIT?'Registro anterior com mais de 10 itens, preservado. Você pode editar ou remover os existentes.':'Limite de 10 alimentos por refeição. Você pode editar, remover ou criar outro registro.';
  const confirmed=mealDraft[mealConfirmed],confirmation=$('#meal-confirmation'),toggle=$('#meal-list-toggle'),otherCount=count-(confirmed?1:0);
  confirmation.hidden=!confirmed;
  confirmation.innerHTML=confirmed?mealItemCard(confirmed,mealConfirmed,true):'';
  const others=mealDraft.map((x,i)=>i===mealConfirmed?'':mealItemCard(x,i)).join('');
  toggle.hidden=!otherCount;toggle.setAttribute?.('aria-expanded',String(mealListOpen&&otherCount>0));
  toggle.innerHTML='<span>'+(mealListOpen?'Recolher alimentos':confirmed?'Ver mais '+otherCount+' alimento'+(otherCount===1?'':'s'):'Ver '+otherCount+' alimento'+(otherCount===1?'':'s')+' adicionado'+(otherCount===1?'':'s'))+'</span><span aria-hidden="true">'+(mealListOpen?'⌃':'⌄')+'</span>';
  box.hidden=!mealListOpen||!otherCount;box.innerHTML=others;
  const next=$('#meal-next');next.hidden=mealEditorOpen||count>=MEAL_LIMIT;next.textContent=count?'+ Adicionar outro alimento':'+ Adicionar alimento';
  $('#meal-editor').hidden=!mealEditorOpen;
  const totals=mealEnergy(mealDraft);$('#meal-total').textContent=state.settings.energy&&count?(totals.known?'Total estimado: ~'+num(totals.sum)+' kcal':'Sem estimativa')+(totals.missing?' · '+totals.missing+' sem valor':''):'';
  const removed=$('#meal-removed');removed.hidden=!mealRemoved;removed.innerHTML=mealRemoved?'<span>Alimento removido.</span><button type="button" data-action="meal-restore">Desfazer</button>':'';
  $('#meal-editor-title').textContent=mealEditing>=0?'Editar alimento':'Adicionar alimento';
  const add=$('#meal-add'),save=$('#meal-save');
  add.textContent=mealEditing>=0?'Confirmar alteração':'+ Adicionar alimento';
  add.hidden=!mealEditorOpen;
  if(save){save.className=(mealEditorOpen?'secondary':'primary')+' wide';}
  updateMealSuggestions($('#record-form'));
  $('#meal-cancel').hidden=false;$('#meal-cancel').textContent=mealEditing>=0?'Cancelar edição':'Limpar campos';
}
function openNextMealItem(){
  if(mealDraft.length>=MEAL_LIMIT)return;
  mealEditorOpen=true;mealListOpen=false;renderMealDraft();setRecordError('');focusMealControl('#food-search');
}
function announceMealConfirmation(message,item){
  mealConfirmation=message;$('#meal-feedback').textContent=message+': '+item.name+'. '+itemPortion(item)+'. A refeição ainda precisa ser salva.';
}
function clearMealEditor(f){
  clearFoodErrors(f);foodSearchAwaiting=false;
  for(const key of ['name','qty','kcal','foodIndex','gramsPerUnit'])field(f,key).value='';
  for(const key of ['protein','carbs','fat'])setOptional(f,key,'');
  field(f,'unit').value='g';configureWeight(f);$('#food-search').value='';$('#food-results').hidden=true;$('#food-selected').hidden=true;
  $('#food-hint').textContent='Algumas preparações variam. Registre sem estimativa se preferir.';const details=sheet.querySelector('.meal-editor .nutrition-details');if(details)details.open=false;mealEditing=-1;
}
function readMealItem(d){
  const name=String(d.name||'').trim(),qty=d.qty?Number(d.qty):null,kcal=d.kcal===''||d.kcal==null?null:Number(d.kcal);
  if(!name||name.length>120){setRecordError('Informe o alimento ou prato.','name');return null}
  if(qty!=null&&(!Number.isFinite(qty)||qty<.1||qty>9999)){setRecordError('Informe uma quantidade válida.','qty');return null}
  if(kcal!=null&&(!Number.isFinite(kcal)||kcal<0||kcal>10000)){setRecordError('Confira a estimativa da porção.','kcal');return null}
  const gramsPerUnit=d.unit==='g'||!d.gramsPerUnit?null:Number(d.gramsPerUnit);
  if(gramsPerUnit!=null&&(!Number.isFinite(gramsPerUnit)||gramsPerUnit<=0||gramsPerUnit>9999)){setRecordError('Confira o peso aproximado por medida.','gramsPerUnit');return null}
  const nutrients={};
  for(const key of ['protein','carbs','fat']){let val=d[key]==null||d[key]===''?null:Number(d[key]);if(val!=null&&(!Number.isFinite(val)||val<0||val>9999)){setRecordError('Confira os valores nutricionais da porção.',key);return null}nutrients[key]=val}
  return {name,qty,unit:d.unit||'g',kcal:kcal==null?null:Math.round(kcal),foodIndex:String(d.foodIndex??''),gramsPerUnit,...nutrients};
}
function commitMealItem(f,required=false){
  const d=Object.fromEntries(new FormData(f));
  const pending=foodSearchAwaiting||String(d.name||'').trim()||d.qty||d.kcal||d.protein||d.carbs||d.fat||mealEditing>=0;
  if(!pending&&!required)return true;
  if(foodSearchAwaiting){setRecordError('Selecione um resultado ou use o texto como alimento personalizado.','food-search');return false}
  if(!validateControls(f,true))return false;
  const item=readMealItem(d);if(!item)return false;
  if(mealEditing<0&&mealDraft.length>=MEAL_LIMIT){setRecordError('Limite de 10 alimentos. Edite ou remova um item, ou registre outra refeição.');return false}
  const isNew=mealEditing<0;
  if(!isNew)mealDraft[mealEditing]=item;else mealDraft.push(item);
  const index=isNew?mealDraft.length-1:mealEditing;
  clearMealEditor(f);
  if(required){mealConfirmed=index;mealEditorOpen=false;mealListOpen=false;announceMealConfirmation(isNew?'Alimento adicionado!':'Alteração confirmada!',item)}
  renderMealDraft();setRecordError('');
  if(required){play('add');focusMealControl(mealDraft.length<MEAL_LIMIT?'#meal-next':'#meal-confirmation')}
  return true;
}
function editMealItem(index){
  const f=$('#record-form'),item=mealDraft[index];if(!f||!item)return;
  if(index===mealEditing)return;
  if(mealEditing>=0||field(f,'name').value.trim()||field(f,'qty').value||field(f,'kcal').value){setRecordError('Conclua ou cancele o alimento atual antes de editar outro.');return}
  mealEditing=index;mealEditorOpen=true;foodSearchAwaiting=false;clearFoodErrors(f);field(f,'name').value=item.name;field(f,'qty').value=item.qty??'';field(f,'unit').value=item.unit;field(f,'kcal').value=item.kcal??'';field(f,'foodIndex').value=item.foodIndex||'';field(f,'gramsPerUnit').value=item.gramsPerUnit??'';configureWeight(f);setOptional(f,'protein',proteinFor(item)==null?'':Math.round(proteinFor(item)*10)/10);setOptional(f,'carbs',item.carbs);setOptional(f,'fat',item.fat);
  $('#food-search').value='';$('#food-results').hidden=true;$('#food-selected').hidden=true;$('#food-hint').textContent='Altere a quantidade ou o alimento. A estimativa pode ser ajustada.';
  renderMealDraft();setRecordError('');focusMealControl('#record-form [name="name"]');
}
function removeMealItem(index){
  const f=$('#record-form');if(!f||!mealDraft[index])return;
  mealRemoved={index,beforeCount:mealDraft.length,item:mealDraft.splice(index,1)[0]};
  if(mealEditing===index)clearMealEditor(f);else if(mealEditing>index)mealEditing--;
  if(mealConfirmed===index){mealConfirmed=-1;mealConfirmation=''}else if(mealConfirmed>index)mealConfirmed--;
  if(!mealDraft.length){mealEditorOpen=true;mealListOpen=false}
  renderMealDraft();setRecordError('');focusMealControl('#meal-removed button');
}
function restoreMealItem(){
  if(!mealRemoved)return;
  if(mealDraft.length>=Math.max(MEAL_LIMIT,mealRemoved.beforeCount)){setRecordError('Não há espaço para restaurar este item. Remova um alimento primeiro.');return;}
  const {index,item}=mealRemoved;const pos=Math.min(index,mealDraft.length);mealDraft.splice(pos,0,item);
  if(mealEditing>=pos)mealEditing++;mealRemoved=null;mealConfirmed=pos;announceMealConfirmation('Alimento restaurado!',item);renderMealDraft();focusMealControl(mealEditorOpen?'#food-search':mealDraft.length<MEAL_LIMIT?'#meal-next':'#record-form button[type="submit"]');
}
function submitRecord(f){let d=Object.fromEntries(new FormData(f)),type=f.dataset.type,r={type,id:d.recordId||id(),date:d.date,time:d.time||timeNow(),approximate:!!d.approximate};if(d.date>dateKey()||!d.date)return setRecordError('Escolha uma data válida.','date');if(type==='water'){r.amount=int(d.amount,1,3000);if(r.amount===null)return setRecordError('Informe uma quantidade válida.','amount')}if(type==='meals'){
  if(!commitMealItem(f,false))return;
  if(!mealDraft.length){mealEditorOpen=true;renderMealDraft();return setRecordError('Busque ou informe pelo menos um alimento para salvar.','food-search')}
  r.items=mealDraft.map(x=>({...x}));const en=mealEnergy(r.items),first=r.items[0];
  r.name=r.items.length===1?first.name:r.items.map(x=>x.name).join(' + ');r.category=d.category;
  r.qty=r.items.length===1?first.qty:null;r.unit=r.items.length===1?first.unit:'g';r.portion=r.items.length===1?itemPortion(first):r.items.length+' alimentos';
  r.kcal=en.known?en.sum:null;r.foodIndex=r.items.length===1?first.foodIndex:'';r.note=String(d.note||'').trim();r.occasion=String(d.occasion||'').trim().slice(0,60);
}if(type==='workouts'){r.mode=d.mode;r.minutes=Number(d.minutes);r.rhythm=d.rhythm;r.note=d.note.trim();r.energyMethod=d.energyMethod;r.energy=null;if(d.energyMethod==='manual'&&d.energy!==undefined)r.energy=Number(d.energy);if(d.energyMethod==='reference'&&d.matchMET){const est=workoutKcal(d.mode,Number(state.profile.weight),r.minutes);if(est!=null){r.energy=est;r.met=metRefs[d.mode].met;r.weightAtRecord=Number(state.profile.weight)}}}if(type==='sleep'){r.start=d.start;r.end=d.end;r.time=d.end;r.minutes=sleepMinutes(d.start,d.end);r.note=d.note.trim();if(!r.minutes)return setRecordError('Horários de dormir e acordar precisam ser diferentes.','end')}
let previous=state.records.find(x=>x.id===r.id);state.records=state.records.filter(x=>x.id!==r.id);state.records.push(r);day=r.date;dismiss(true);const stored=save();render();if(stored&&type==='water')app.classList.add('cue-water');if(stored&&type==='workouts')app.classList.add('cue-workout');play(type==='water'?'water':'save');showToast(stored?(type==='water'?'Ploc! Água registrada.':type==='workouts'?'✦ Tirim! Treino registrado.':'Tirim! Registro salvo.'):'Registro em memória. Exporte uma cópia.',()=>{state.records=state.records.filter(x=>x.id!==r.id);if(previous)state.records.push(previous);save();render();showToast('Alteração desfeita.')})}
function updateProfile(f){let d=Object.fromEntries(new FormData(f));if(!String(d.name||'').trim())return markFieldError(getControl(f,'name'),'Informe seu nome ou apelido.');state.profile={...state.profile,name:d.name.trim(),height:d.height||'',weight:d.weight||'',adult:!!d.adult,avatar:Number(d.avatar)||0,waterGoal:d.waterGoal||'',age:d.age||'',energySex:d.energySex||'',activity:d.activity??'',energyEligible:!!d.energyEligible,goal:d.goal||'Não informar'};if(!state.profile.name){state.profile.name='Estrela'}save();render();play('save');showToast('Perfil atualizado!')}
function nextOnboard(f){let d=Object.fromEntries(new FormData(f));if(step===1){draft.name=d.name.trim();if(!draft.name)return markFieldError(getControl(f,'name'),'Informe seu nome ou apelido.');step++}else if(step===2){Object.assign(draft,{height:d.height,weight:d.weight,adult:!!d.adult,waterGoal:d.waterGoal});step++}else{draft.avatar=Number(d.avatar);state.profile={...draft};save();page='today';routeStack=[];historyReplace(page);render(true,'forward');play('save');showToast('Bem-vinda à sua trilha, estrela!');return}render(true,'forward')}
function syncReminders(){clearInterval(notifyTimer);if(!state.settings.notify)return;notifyTimer=setInterval(()=>{showToast('Pausa retrô! Que tal água e alguns minutos de descanso?');if('Notification' in window&&Notification.permission==='granted'){try{new Notification('Bora, Corpitcho!',{body:'Pausa para água e descanso, no seu ritmo.',icon:'assets/icon-192.png'})}catch(e){}}},Number(state.settings.interval)*60000)}
async function notifyChange(on){state.settings.notify=on;if(on&&'Notification' in window&&Notification.permission==='default'){try{await Notification.requestPermission()}catch(e){}}save();syncReminders();showToast(on?'Lembretes ligados enquanto o app estiver aberto.':'Lembretes desligados.')}
function getBackup(){let file=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download='bora-corpitcho-backup-'+dateKey()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);showToast('Backup preparado!')}
function install(){if(installPrompt){installPrompt.prompt();installPrompt.userChoice.then(()=>{installPrompt=null});return}openDialog('Instalar o app','<div class="row"><img class="install-icon" src="assets/icon-192.png" alt=""><strong>Bora, Corpitcho!</strong></div><p style="margin:14px 0">Quando publicado em HTTPS, abra no Chrome ou Edge e procure “Instalar aplicativo” na barra de endereço ou no menu. No iPhone, abra no Safari → Compartilhar → Adicionar à Tela de Início.</p><p class="small muted">Na prévia em arquivo local, a instalação não está disponível; use o pacote PWA em um servidor HTTPS ou localhost.</p><button class="primary wide" data-action="close" style="margin-top:15px">Entendi!</button>',false)}
app.addEventListener('submit',e=>{e.preventDefault();let f=e.target;if(!validateControls(f))return;if(f.getAttribute('id')==='onboard-form')nextOnboard(f);if(f.getAttribute('id')==='profile-form')updateProfile(f)});
// Named controls can shadow HTMLFormElement properties (including .id).
sheet.addEventListener('submit',e=>{
  const f=e.target;
  if(f.getAttribute('id')!=='record-form')return;
  e.preventDefault();
  try{setRecordError('');if(f.dataset.type==='meals'&&foodSearchAwaiting){setRecordError('Selecione um resultado ou use o texto como alimento personalizado.','food-search');return}if(validateControls(f))submitRecord(f)}
  catch(err){console.error('Corpitcho: erro ao registrar',err);setRecordError('Não foi possível salvar o registro. Revise os dados e tente novamente.')}
});
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let ds=b.dataset;if(ds.go){go(ds.go);return}if(ds.view){openRecordList(ds.view);return}if(ds.add){openRecord(ds.add);return}if(ds.edit){let r=state.records.find(x=>x.id===ds.edit);if(r)openRecord(r.type,r);return}if(ds.avatar!==undefined){let parent=b.closest('form');parent.querySelectorAll('[data-avatar]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));parent.elements.avatar.value=ds.avatar;if(!state.profile)draft.avatar=Number(ds.avatar);play('tap');return}if(ds.water){field($('#record-form'),'amount').value=ds.water;clearFieldError(field($('#record-form'),'amount'));updateWaterPreset();setRecordError('');play('tap');return}if(ds.rhythm!==undefined){sheet.querySelectorAll('[data-rhythm]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));field($('#record-form'),'rhythm').value=rhythms[Number(ds.rhythm)];play('tap');return}if(ds.food!==undefined){e.preventDefault();selectFood(ds.food);return}if(ds.qtyStep!==undefined){const f=$('#record-form'),q=field(f,'qty');q.value=Math.max(.1,Math.min(9999,Math.round(((Number(q.value)||0)+Number(ds.qtyStep))*10)/10));calcFood();correctField(q);play('tap');return}if(ds.mealEdit!==undefined){editMealItem(Number(ds.mealEdit));return}if(ds.mealRemove!==undefined){removeMealItem(Number(ds.mealRemove));return}if(ds.period){historyPeriod=ds.period;render();play('tap');return}if(ds.historyView){historyView=ds.historyView;render();play('tap');return}if(ds.evolutionType){evolutionType=ds.evolutionType;render();play('tap');return}if(ds.hist){historyType=ds.hist;historyView='chart';render();play('tap');return}if(ds.ideaFilter){ideaFilter=ds.ideaFilter;render();return}if(ds.idea!==undefined){useIdea(Number(ds.idea));return}if(ds.workoutIdea!==undefined){useWorkoutIdea(Number(ds.workoutIdea));return}if(ds.day){day=ds.day;go('today');return}if(ds.delete){let r=state.records.find(x=>x.id===ds.delete);if(r&&confirm('Excluir este registro?')){state.records=state.records.filter(x=>x.id!==r.id);dismiss(true);save();render();showToast('Registro excluído.',()=>{state.records.push(r);save();render();showToast('Registro restaurado.')})}return}
switch(ds.action){case 'food-custom':selectCustomFood();break;case 'meal-list-toggle':mealListOpen=!mealListOpen;renderMealDraft();focusMealControl('#meal-list-toggle');break;case 'meal-next':openNextMealItem();break;case 'meal-add':commitMealItem($('#record-form'),true);break;case 'meal-cancel':{const editing=mealEditing>=0;clearMealEditor($('#record-form'));if(editing&&mealDraft.length)mealEditorOpen=false;renderMealDraft();setRecordError('');focusMealControl(mealEditorOpen?'#food-search':mealDraft.length<MEAL_LIMIT?'#meal-next':'#record-form button[type="submit"]');break;}case 'meal-restore':restoreMealItem();break;case 'back':goBack();break;case 'close':dismiss();break;case 'onback':step=Math.max(1,step-1);render(true,'back');play('back');break;case 'onskip':draft.height=draft.weight=draft.waterGoal='';draft.adult=false;step=3;render(true,'forward');break;case 'undo':if(undoAction){let a=undoAction;undoAction=null;a()}break;case 'prevperiod':historyShift(-1);break;case 'nextperiod':if(canHistoryNext())historyShift(1);break;case 'preview':play('preview',true);showToast('Prévia: som de vitória retrô!');break;case 'install':install();break;case 'export':getBackup();break;case 'import':$('#import-file').click();break;case 'clear':if(confirm('Apagar o perfil e todos os registros deste navegador? Exporte seu backup antes.')){state=blank();save();step=1;draft={name:'',height:'',weight:'',avatar:0,adult:false,waterGoal:''};day=dateKey();page='today';routeStack=[];historyReplace(page);syncReminders();render(true);showToast('Dados locais apagados.')}break;}});
document.addEventListener('change',e=>{let t=e.target;correctField(t);if(t.name==='start'&&t.form)correctField(t.form.elements.namedItem('end'));if(t.id==='idea-meal'){ideaMeal=t.value;render();return}if(t.id==='day'){if(t.value&&t.value<=dateKey()){day=t.value;render()}return}if(t.dataset.setting){let k=t.dataset.setting;if(k==='notify'){notifyChange(t.checked);return}state.settings[k]=t.checked;save();if(k==='sound'&&t.checked)play('preview');if(k==='motion')document.body.classList.toggle('reduce-motion',t.checked);if(k==='energy')showToast(t.checked?'Estimativas visíveis.':'Estimativas ocultas.');return}if(t.name==='interval'){state.settings.interval=Number(t.value);save();syncReminders();return}if(t.closest('#record-form')){if(t.name==='category'||t.name==='time')updateMealMoment(t.form,t.name==='category');if(['start','end'].includes(t.name))updateSleep();if(['mode','energyMethod'].includes(t.name))updateEnergy();if(t.name==='unit'){configureWeight($('#record-form'),true);calcFood()}}});
document.addEventListener('input',e=>{let t=e.target;correctField(t);if(t.id==='reference-search'){const rows=$('#reference-rows');if(rows)rows.innerHTML=referenceRows(t.value);return}if(t.closest('#record-form')&&t.name==='time')updateMealMoment(t.form);if(t.id==='food-search'){foodSearchAwaiting=!!t.value.trim();updateMealSuggestions($('#record-form'));if(!foodSearchAwaiting)clearFieldError(t);showFoods(t.value);const feedback=$('#food-selected');if(feedback)feedback.hidden=true;}if(t.closest('#record-form')&&t.name==='amount')updateWaterPreset();if(t.closest('#record-form')&&t.name==='minutes')updateWorkoutEstimate();if(t.closest('#record-form')&&['qty','gramsPerUnit'].includes(t.name))calcFood();if(t.closest('#record-form')&&t.name==='name'){let f=$('#record-form');foodSearchAwaiting=false;updateMealSuggestions(f);clearFieldError($('#food-search'));$('#food-search').value='';$('#food-results').hidden=true;$('#food-selected').hidden=true;if(field(f,'foodIndex').value!==''){field(f,'foodIndex').value='';field(f,'kcal').value='';for(const k of ['protein','carbs','fat'])setOptional(f,k,'');configureWeight(f,true);const feedback=$('#food-selected');if(feedback)feedback.hidden=true;$('#food-hint').textContent='Alimento personalizado. Informe o valor pelo rótulo, se desejar.'}}});
sheet.addEventListener('keydown',e=>{if(e.target.id==='food-search'&&e.key==='Enter'){e.preventDefault();const search=$('#food-search'),direct=foodMatches(search?.value||'').find(x=>x.rank<4);if(search?.value.trim()){if(foodNorm(search.value)&&direct)selectFood(direct.index);else selectCustomFood()}}});
sheet.addEventListener('cancel',e=>{e.preventDefault();dismiss()});sheet.addEventListener('click',e=>{if(e.target===sheet){let r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}});
$('#import-file').addEventListener('change',async e=>{let f=e.target.files[0];if(!f)return;try{if(f.size>5*1024*1024)throw new Error('Tamanho');let parsed=JSON.parse(await f.text());if(!validState(parsed))throw new Error('Formato');if(confirm('Substituir todos os registros e o perfil local pelo backup?')){state={...blank(),...parsed,settings:{...blank().settings,...parsed.settings,notify:false}};save();step=1;page='today';day=dateKey();routeStack=[];historyReplace(page);syncReminders();render(true);showToast('Backup importado!')}}catch(err){showToast('Arquivo inválido. Use um backup JSON deste app.')}e.target.value=''});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});window.addEventListener('appinstalled',()=>showToast('App instalado! Bora levar seu ritmo com você.'));
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
window.addEventListener('popstate',handlePop);
if(state.profile){
  if(allPages.includes(location.hash.slice(1)))page=location.hash.slice(1);
  if(globalThis.history?.state?.corpitcho&&Array.isArray(globalThis.history.state.trail))routeStack=globalThis.history.state.trail.filter(p=>allPages.includes(p));
  historyReplace(page);
}
render();syncReminders();
})();
