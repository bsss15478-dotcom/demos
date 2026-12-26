const list=[];
function add(prefix,rows){
for(const row of rows.split('\n')){
 const [start,brand,...names]=row.split('|');
 names.forEach((name,i)=>list.push({code:prefix+String(Number(start)+i).padStart(2,'0'),brand,name}))
}}
add('M',`0|Christian Dior|Oud Ispahan
0|Christian Dior|Dior Homme|Dior Homme Intense|Dior Homme Sport|Fahrenheit|Bois d’Argent|Gris Montaigne|Sauvage|Sauvage Elixir
8|Chanel|Allure Sport|Bleu de Chanel|Allure Homme
11|Paco Rabanne|Black XS Homme|Black XS L’Excès Homme|Invictus|One Million|One Million Lucky|Pure XS Homme
17|Gucci|Gucci Oud Intense|Gucci Oud|Gucci Guilty Homme
20|Guerlain|L’Homme Idéal|L’Instant Pour Homme|Santal Royal
23|Yves Saint Laurent|L’Homme|La Nuit de L’Homme|Y|Suprême Bouquet
27|Dolce & Gabbana|D&G Classic|Intenso|K|The One Homme|The One Royal Night|The One Sport
33|Hugo Boss|Boss Bottled|Boss The Scent Homme|Hugo Boss|Hugo Boss Orange
37|Giorgio Armani|Acqua Di Giò Homme|Stronger With You|Armani Code Profumo|Black Code Armani
41|Tom Ford|Black Orchid|Fucking Fabulous|Ombre Leather|Oud Wood|Tobacco Oud|Tobacco Vanille
47|Givenchy|Blue Label|Gentleman 2017|Gentleman Eau de Parfum|π (Pi)
51|Azzaro|Chrome|Wanted
53|Jean Paul Gaultier|Le Beau Male|Le Male|Ultra Male|Scandal
57|Lacoste|Lacoste Noir|Lacoste Blanc|Lacoste Essentiel
60|Creed|Aventus|Silver Mountain Water
62|Versace|Blue Jeans|Eros Homme|Dylan Blue
65|Carolina Herrera|212 Men|212 VIP
67|Ralph Lauren|Polo Black|Polo Blue Golden Blend
69|Calvin Klein|Euphoria Intense|CK One Gold
71|Viktor & Rolf|Spice Bomb
71|Van Cleef|Midnight in Paris
72|Valentino|Valentino Uomo
73|Sospiro|Erba Pura
74|Nikos|Sculpture
75|Narciso Rodriguez|Narciso Rodriguez For Him
76|Mont Blanc|Legend
77|Lancôme|Oud Bouquet
78|Joop|Joop Homme
79|Issey Miyake|L’Eau d’Issey
80|Hermès|Terre d’Hermès
81|Francis Kurkdjian|Baccarat Rouge 540
82|Dunhill|Désire Blue
83|Diesel|Fuel For Life|Bad
85|Cartier|Déclaration
86|Bvlgari|Man In Black
87|Amouage|Interlude Man
88|Mancera|Rose Vanille
89|Montale|Black Aoud
90|Prada|Prada L’Homme
91|Kenzo|Aqua Kenzo Homme|Kenzo`);
add('W',`1|Christian Dior|Addict|Hypnotic Poison|J’adore|Joy|Miss Dior Chérie|Poison Girls
7|Dolce & Gabbana|L’Impératrice 3|Light Blue Femme|The One Désire|The One Femme|The Only One Intense|The Only One
13|Chanel|Allure Femme|Chance|Chance Eau Tendre|Coco Mademoiselle|Gabrielle
18|Gucci|Gucci Oud Intense|Gucci Oud|Gucci Bamboo|Gucci Bloom|Gucci Flora|Gucci Guilty Femme
24|Guerlain|Insolence|L’Instant Pour Femme|La Petite Robe Noire|Mon Guerlain|Samsara|Shalimar
30|Jean Paul Gaultier|La Belle|Scandal|Scandal A Paris|Scandal By Night
34|Yves Saint Laurent|Suprême Bouquet|Black Opium|Cinéma|Elle|Libre|Manifesto|Mon Paris
41|Escada|Born In Paradise|Cherry In The Air|Collection|Magnétisme pour Femme|Miami Blossom|Moon Sparkle Femme|Rockin’ Rio|Taj Sunset
49|Giorgio Armani|Because It’s You|Code For Her|My Way|Si|Si Fiori|Si Passion
55|Givenchy|Amarige|L’Interdit 2018|Play Femme|Very Irrésistible
59|Carolina Herrera|212 Sexy Femme|212 VIP Femme|Good Girl
62|Paco Rabanne|Black XS Femme|Lady Million|Olympéa|Pure XS
66|Lancôme|Oud Bouquet|Hypnose Femme|Idole|La Nuit Trésor|La Vie Est Belle|Trésor Midnight
72|Elie Saab|Eau Couture|Girl Of Now|Le Parfum
75|Burberry|Burberry Her|My Burberry|Week End For Women
78|Tom Ford|Black Orchid|Fucking Fabulous|Oud Wood|Soleil Blanc|Tobacco Oud|Tobacco Vanille|Noir Pour Femme|Orchid Soleil|Velvet Orchid
87|Versace|Crystal Noir|Dylan Blue Women|Eros Femme
90|Viktor & Rolf|Bonbon|Flower Bomb
92|Victoria’s Secret|Coconut Passion|Wicked
94|Roberto Cavalli|Paradiso|Roberto Cavalli
96|Avon|Far Away|Incandessence|Little Black Dress|Today|Tomorrow
101|Yves Rocher|Evidence|Quelques Notes d’Amour
104|Oriflame|Amber Elixir|Éclat Femme|Enigma|Giordani Gold|Giordani Gold Essenza|Possess Femme
110|Britney Spears|Fantasy|Midnight Fantasy|Private Show
113|Bvlgari|Goldea New|Jasmin Noir New
115|Cacharel|Amor Amor|Yes I Am
117|Calvin Klein|CK One Unisexe|Euphoria Femme
119|Narciso Rodriguez|Fleur Musc For Her|Narciso Rodriguez For Her
121|Lacoste|Lacoste 2002 Femme|Touch Of Pink
123|Lolita Lempicka|Lolita Lempicka|Sweet
125|Nina Ricci|L’Extase|Nina|Ricci
128|Cartier|Panthère
129|Diesel|Loverdose
130|Donna Karan|Be Delicious Pool|Party Mai Tai
132|Marc Jacobs|Décadence
133|Paris Hilton|Pawshwton
134|Sospiro|Erba Pura
135|Thierry Mugler|Alien
136|Valentino|Valentina
137|Zara|Zara Women
140|Montale|Black Aoud
141|Hermès|Twilly Hermès`);
