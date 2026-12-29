// Curated sets use "clue=answer" rows. Choices are shuffled by createGame.
function expandQuestions(bank) {
  const add = (c, q, answer, pool, media = {}) => {
    const others = [...new Set(pool)].filter(x => x !== answer);
    bank.push({c, q, a:0, o:[answer, ...shuffle(others).slice(0,3)], ...media});
  };
  const rows = text => text.trim().split(/\s*\|\s*|\n/).map(row => row.split("="));
  function set(c, prompt, text) {
    const pairs = rows(text);
    const pool = pairs.map(pair => pair[1]);
    for (const [clue, answer] of pairs) add(c, prompt.replace("{}",clue),answer,pool);
  }

  // Each country supplies a flag and a geography clue.
  const countries = rows(`
ng=Nigeria=Lagos|sn=Senegal=Dakar|ci=Ivory Coast=Abidjan|ml=Mali=Bamako
bj=Benin=Cotonou|tg=Togo=Lomé|sl=Sierra Leone=Freetown|lr=Liberia=Monrovia
bf=Burkina Faso=Ouagadougou|ne=Niger=Niamey|gm=The Gambia=Banjul|gn=Guinea=Conakry
eg=Egypt=Alexandria|ma=Morocco=Marrakesh|dz=Algeria=Algiers|tn=Tunisia=Tunis
et=Ethiopia=Addis Ababa|so=Somalia=Mogadishu|tz=Tanzania=Dar es Salaam|ug=Uganda=Kampala
rw=Rwanda=Kigali|zm=Zambia=Lusaka|zw=Zimbabwe=Harare|mw=Malawi=Lilongwe
na=Namibia=Windhoek|bw=Botswana=Gaborone|ao=Angola=Luanda|mz=Mozambique=Maputo
mg=Madagascar=Antananarivo|mu=Mauritius=Port Louis|cd=DR Congo=Kinshasa|ga=Gabon=Libreville
gb=United Kingdom=Manchester|ie=Ireland=Cork|fr=France=Lyon|es=Spain=Seville
pt=Portugal=Porto|it=Italy=Naples|de=Germany=Munich|nl=Netherlands=Rotterdam
be=Belgium=Bruges|at=Austria=Salzburg|pl=Poland=Kraków|cz=Czechia=Prague
se=Sweden=Gothenburg|dk=Denmark=Copenhagen|fi=Finland=Helsinki|no=Norway=Bergen
is=Iceland=Reykjavík|gr=Greece=Thessaloniki|hr=Croatia=Dubrovnik|ua=Ukraine=Kyiv
ro=Romania=Bucharest|hu=Hungary=Budapest|rs=Serbia=Belgrade|bg=Bulgaria=Sofia
cn=China=Shanghai|th=Thailand=Phuket|vn=Vietnam=Hanoi|ph=Philippines=Manila
my=Malaysia=Kuala Lumpur|id=Indonesia=Surabaya|pk=Pakistan=Karachi|bd=Bangladesh=Dhaka
lk=Sri Lanka=Colombo|bt=Bhutan=Thimphu|mn=Mongolia=Ulaanbaatar|kz=Kazakhstan=Almaty
sa=Saudi Arabia=Jeddah|ae=United Arab Emirates=Dubai|qa=Qatar=Doha|jo=Jordan=Amman
au=Australia=Melbourne|nz=New Zealand=Auckland|fj=Fiji=Suva|pg=Papua New Guinea=Port Moresby
us=United States=Chicago|cu=Cuba=Havana|tt=Trinidad and Tobago=Port of Spain|cr=Costa Rica=Limón
ar=Argentina=Rosario|cl=Chile=Valparaíso|co=Colombia=Medellín|pe=Peru=Cusco
uy=Uruguay=Montevideo|ec=Ecuador=Quito`);
  countries.forEach(([f,name,city],i) => {
    const region = countries.slice(Math.floor(i/8)*8, Math.floor(i/8)*8+8);
    const group = region.length >= 4 ? region : countries.slice(-8);
    const names = group.map(row => row[1]);
    add("flags","Which country's flag is this?",name,names,{f});
    if (i%2) add("world",`Which of these cities is in ${name}?`,city,group.map(row => row[2]));
    else add("world",`Which country is home to ${city}?`,name,names);
  });

  set("naija","What is the capital of {} State?",`
Abia=Umuahia|Adamawa=Yola|Akwa Ibom=Uyo|Anambra=Awka|Bauchi=Bauchi|Bayelsa=Yenagoa
Benue=Makurdi|Borno=Maiduguri|Cross River=Calabar|Delta=Asaba|Ebonyi=Abakaliki|Edo=Benin City
Ekiti=Ado-Ekiti|Enugu=Enugu|Gombe=Gombe|Imo=Owerri|Jigawa=Dutse|Kaduna=Kaduna
Kano=Kano|Katsina=Katsina|Kebbi=Birnin Kebbi|Kogi=Lokoja|Kwara=Ilorin|Lagos=Ikeja
Nasarawa=Lafia|Niger=Minna|Ogun=Abeokuta|Ondo=Akure|Osun=Osogbo|Oyo=Ibadan
Plateau=Jos|Rivers=Port Harcourt|Sokoto=Sokoto|Taraba=Jalingo|Yobe=Damaturu|Zamfara=Gusau`);
  set("naija","Which Nigerian state is home to {}?",`
Olumo Rock=Ogun|Zuma Rock=Niger|Idanre Hills=Ondo|Yankari Game Reserve=Bauchi
Obudu Mountain Resort=Cross River|the Osun-Osogbo Sacred Grove=Osun|Lekki Conservation Centre=Lagos|the city of Wudil=Kano
Ogbunike Caves=Anambra|Awhum Waterfall=Enugu|Ikogosi Warm Springs=Ekiti|the Argungu Fishing Festival=Kebbi
the confluence of the Niger and Benue=Kogi|Gurara Falls=Niger|Matsirga Falls=Kaduna|the city of Aba=Abia
the city of Warri=Delta|the city of Ogbomoso=Oyo|the town of Bonny=Rivers|the city of Zaria=Kaduna`);
  set("naija","Who wrote “{}”?",`
Half of a Yellow Sun=Chimamanda Ngozi Adichie|The Famished Road=Ben Okri|The Joys of Motherhood=Buchi Emecheta|Death and the King’s Horseman=Wole Soyinka
Arrow of God=Chinua Achebe|The Palm-Wine Drinkard=Amos Tutuola|Stay with Me=Ayọ̀bámi Adébáyọ̀|The Fishermen=Chigozie Obioma
My Sister, the Serial Killer=Oyinkan Braithwaite|The Secret Lives of Baba Segi’s Wives=Lola Shoneyin|Everything Good Will Come=Sefi Atta|The Passport of Mallam Ilia=Cyprian Ekwensi`);
  set("naija","In which year did {}?",`
Nigeria become a republic=1963|Abuja officially replace Lagos as capital=1991|Nigeria introduce the naira=1973|the Fourth Republic begin=1999
the Northern and Southern protectorates merge=1914|Nigeria host the Second World Black and African Festival of Arts and Culture=1977|Nigeria win Olympic men’s football gold=1996|the Super Eagles first play in a FIFA World Cup=1994
Nigeria celebrate 50 years of independence=2010|Lagos State come into existence=1967`);
  for (const [q,answer,...others] of [
    ["What do Nigerians call the one-year graduate service programme?","NYSC","WAEC","JAMB","NECO"],
    ["Which institution issues naira notes?","CBN","NCC","NTA","NPA"],
    ["What is the smaller unit of the naira?","Kobo","Pesewa","Cent","Penny"],
    ["Which commission organises Nigeria’s presidential elections?","INEC","NCC","NUC","FRSC"],
    ["Which bird tops Nigeria’s coat of arms?","Eagle","Falcon","Peacock","Ostrich"],
    ["What animals stand on either side of Nigeria’s coat of arms?","Horses","Lions","Elephants","Leopards"],
    ["What is Nigeria’s international dialling code?","+234","+233","+254","+237"],
    ["Which country borders Nigeria to the west?","Benin","Ghana","Cameroon","Togo"],
    ["Which ocean lies off Nigeria’s coast?","Atlantic","Indian","Pacific","Arctic"],
    ["What is the nickname of Nigeria’s women’s national football team?","Super Falcons","Black Queens","Lionesses","Copper Queens"]
  ]) add("naija",q,answer,others);

  set("music","Who released the album “{}”?",`
Made in Lagos=Wizkid|A Good Time=Davido|African Giant=Burna Boy|Rave & Roses=Rema
Mr. Money with the Vibe=Asake|19 & Dangerous=Ayra Starr|Born in the Wild=Tems|Laughter, Tears and Goosebumps=Fireboy DML
Boy Alone=Omah Lay|King of Love=Kizz Daniel|Carpe Diem=Olamide|Celia=Tiwa Savage
Simisola=Simi|Gold=Adekunle Gold|Double Trouble=P-Square|The Entertainer=D’banj
The Villain I Never Was=Black Sherif|Somewhere Between Beauty & Magic=Joeboy|The Mayor of Lagos=Mayorkun|Empress=Yemi Alade
Superstar=Wizkid|Timeless=Davido|Love, Damini=Burna Boy|HEIS=Rema
Work of Art=Asake|The Year I Turned 21=Ayra Starr|Playboy=Fireboy DML|No Bad Songz=Kizz Daniel
Baddest Guy Ever Liveth=Olamide|R.E.D=Tiwa Savage|Catch Me If You Can=Adekunle Gold|Mama Africa=Yemi Alade`);
  set("music","Whose hit single is “{}”?",`
Ojuelegba=Wizkid|Fall=Davido|Last Last=Burna Boy|Dumebi=Rema|Sungba=Asake
Bloody Samaritan=Ayra Starr|Free Mind=Tems|Peru=Fireboy DML|Soso=Omah Lay|Cough (Odo)=Kizz Daniel
Wo!!=Olamide|All Over=Tiwa Savage|Duduke=Simi|Orente=Adekunle Gold|Oliver Twist=D’banj
Johnny=Yemi Alade|Baby=Joeboy|Mad Over You=Runtown|Duro=Tekno|Shake Body=Skales
Kukere=Iyanya|Gaga Crazy=Chuddy K|Gongo Aso=9ice|Ijoya=Weird MC|Joromi (2017)=Simi
Away (2021)=Ayra Starr|Anybody=Burna Boy|If=Davido|Bad Influence=Omah Lay|Bandana (feat. Asake)=Fireboy DML
Soweto (with Tempoe)=Victony|Finesse (feat. BNXN)=Pheelz|Ku Lo Sa=Oxlade|Declan Rice=Odumodublvck|Who’s Your Guy?=Spyro
Kwaku the Traveller=Black Sherif|Terminator (2023)=King Promise|People=Libianca|Water (2023)=Tyla|Jerusalema (feat. Nomcebo)=Master KG`);
  set("music","Which artist is also known by the name {}?",`
Damini Ogulu=Burna Boy|Ayodeji Balogun=Wizkid|David Adeleke=Davido|Divine Ikubor=Rema|Ahmed Ololade=Asake
Oyinkansola Aderibigbe=Ayra Starr|Temilade Openiyi=Tems|Adedamola Adefolahan=Fireboy DML|Stanley Didia=Omah Lay|Oluwatobiloba Anidugbe=Kizz Daniel
Oladapo Oyebanjo=D’banj|Michael Collins Ajereh=Don Jazzy|Innocent Idibia=2Baba|Augustine Kelechi=Tekno|Douglas Agu=Runtown`);

  set("movies","Who directed “{}”?",`
Jaws=Steven Spielberg|Inception=Christopher Nolan|Get Out=Jordan Peele|Pulp Fiction=Quentin Tarantino
Goodfellas=Martin Scorsese|The Godfather=Francis Ford Coppola|Barbie (2023)=Greta Gerwig|Black Panther=Ryan Coogler
The Matrix (1999)=The Wachowskis|Gladiator (2000)=Ridley Scott|Mad Max: Fury Road=George Miller|The Grand Budapest Hotel=Wes Anderson
Dune (2021)=Denis Villeneuve|Parasite=Bong Joon Ho|Spirited Away=Hayao Miyazaki|The Fellowship of the Ring=Peter Jackson
La La Land=Damien Chazelle|Moonlight (2016)=Barry Jenkins|Selma=Ava DuVernay|Do the Right Thing=Spike Lee
King of Boys=Kemi Adetiba|Lionheart (2018)=Genevieve Nnaji|The Figurine=Kunle Afolayan|The Wedding Party (2016)=Kemi Adetiba
The Woman King=Gina Prince-Bythewood|Wonder Woman (2017)=Patty Jenkins|The Terminator=James Cameron|Psycho (1960)=Alfred Hitchcock
Star Wars (1977)=George Lucas|The Shining=Stanley Kubrick`);
  set("movies","Who played {}?",`
Jack Dawson in Titanic=Leonardo DiCaprio|Rose in Titanic=Kate Winslet|Neo in The Matrix=Keanu Reeves|Morpheus in The Matrix (1999)=Laurence Fishburne
Iron Man in the MCU=Robert Downey Jr.|Thor in the MCU=Chris Hemsworth|Black Widow in the MCU=Scarlett Johansson|T’Challa in Black Panther=Chadwick Boseman
Nakia in Black Panther=Lupita Nyong’o|Killmonger in Black Panther=Michael B. Jordan|Shuri in Black Panther=Letitia Wright|Okoye in Black Panther=Danai Gurira
Hermione in the Harry Potter films=Emma Watson|Harry Potter in the eight original films=Daniel Radcliffe|Ron Weasley in the Harry Potter films=Rupert Grint|Gandalf in The Lord of the Rings=Ian McKellen
Frodo in The Lord of the Rings=Elijah Wood|Katniss in The Hunger Games=Jennifer Lawrence|Bella in Twilight=Kristen Stewart|Edward Cullen in Twilight=Robert Pattinson
the title role in Forrest Gump=Tom Hanks|the title role in Rocky=Sylvester Stallone|Ethan Hunt in Mission: Impossible=Tom Cruise|Indiana Jones in Raiders of the Lost Ark=Harrison Ford
James Bond in Skyfall=Daniel Craig|the Joker in The Dark Knight=Heath Ledger|Batman in The Dark Knight=Christian Bale|Harley Quinn in Birds of Prey=Margot Robbie
Ken in Barbie (2023)=Ryan Gosling|Paul Atreides in Dune (2021)=Timothée Chalamet|Chani in Dune (2021)=Zendaya|Maximus in Gladiator=Russell Crowe
Prince Akeem in Coming to America=Eddie Murphy|the Genie in Aladdin (2019)=Will Smith|Katniss’s mentor Haymitch=Woody Harrelson|Jack Sparrow in Pirates of the Caribbean=Johnny Depp
Miranda Priestly in The Devil Wears Prada=Meryl Streep|Elle Woods in Legally Blonde=Reese Witherspoon|Andy in The Devil Wears Prada=Anne Hathaway|Black Adam in the 2022 film=Dwayne Johnson`);
  set("movies","Which film features {}?",`
a spinning top used as a reality check=Inception|a bus that must stay above 50 mph=Speed|a DeLorean time machine=Back to the Future|a volleyball named Wilson=Cast Away
a hotel called the Overlook=The Shining|a clownfish named Marlin=Finding Nemo|a rat named Remy=Ratatouille|a robot left to clean Earth=WALL-E
a floating house bound for Paradise Falls=Up|a magical Colombian house called Casita=Encanto|a snowman named Olaf=Frozen|a dragon called Toothless=How to Train Your Dragon
a princess named Fiona=Shrek|a chef named Linguini=Ratatouille|the fictional kingdom of Zamunda=Coming to America|a newspaper called the Daily Planet=Superman|a boxer named Apollo Creed=Rocky`);

  const emojiFilms = rows(`
🧙‍♂️💍🌋=The Lord of the Rings|👠🎃🕛=Cinderella|🍎🪞👸=Snow White|🌹🏰🐾=Beauty and the Beast
🧜‍♀️🦀🌊=The Little Mermaid|🧞‍♂️🪔🕌=Aladdin|🐘👂🎪=Dumbo|🦌🌲❄️=Bambi
🤥🪵🦗=Pinocchio|🧚🏴‍☠️👦=Peter Pan|🏹🐻👩‍🦰=Brave|👱‍♀️🗼🌸=Tangled
🌊🛶🐓=Moana|🌺👽🏄=Lilo & Stitch|👹🚪👧=Monsters, Inc.|🤠🚀🧸=Toy Story
🏎️⚡🏁=Cars|👨‍👩‍👧‍👦🦸‍♂️🔴=The Incredibles|🧠😊😢=Inside Out|🎹🎷👻=Soul
🦊🐰🚔=Zootopia|🐝🍯⚖️=Bee Movie|🐧💃❄️=Happy Feet|🦣🦥🧊=Ice Age
🦁🦓🦒🦛=Madagascar|🧅👹🐴=Shrek|🐈👢⚔️=Puss in Boots|🐉🛡️🪽=How to Train Your Dragon
🍌🟡🥽=Minions|🐔🏃‍♀️🚧=Chicken Run|🐭🚗🏠=Stuart Little|🦍🏙️✈️=King Kong
👽🚲🌕=E.T.|🦈🏖️🚤=Jaws|🦖🏙️🇯🇵=Godzilla|🐍✈️😱=Snakes on a Plane
👨‍🚀🌽🕳️=Interstellar|👨‍🚀🥔🔴=The Martian|🌌⚔️🤖=Star Wars|🌀💤🏙️=Inception
💊🔴🔵=The Matrix|🚗⚡🕰️=Back to the Future|🤖🕶️🔥=The Terminator|🕶️👽⚫=Men in Black
🦸‍♂️📰🪐=Superman|🛡️🇺🇸⭐=Captain America|🔨⚡🌈=Thor|💚😡💪=Hulk
🐜👨🔬=Ant-Man|🐈‍⬛👑🌍=Black Panther|🧲🤖❤️=Iron Man|🃏🤡🪜=Joker
🧙‍♀️🟢🩷=Wicked|🪄⚡🦉=Harry Potter|🦁🧙‍♀️🚪=The Lion, the Witch and the Wardrobe|🧛‍♂️🐺🌲=Twilight
🏹🔥🐦=The Hunger Games|🦍🌎🗽=Planet of the Apes|🧑‍🚀🛰️🌍=Gravity|🌪️👠🟨=The Wizard of Oz
🏠👦🎄=Home Alone|💚🎄🎁=The Grinch|🚂❄️🎅=The Polar Express|🧝‍♂️🎅🏙️=Elf
🍫🏭🎫=Charlie and the Chocolate Factory|🐰⏱️🕳️=Alice in Wonderland|👧📚🧠=Matilda|👩☂️👜=Mary Poppins
🥊🏃‍♂️🪜=Rocky|🏐🏝️📦=Cast Away|🏃‍♂️🍫🪶=Forrest Gump|🎹🚢🎼=The Legend of 1900
🚌💣💨=Speed|🚘💨🚓=The Fast and the Furious|✈️🕶️🏍️=Top Gun|🚢🏴‍☠️👨‍✈️=Captain Phillips
😴💍🐅=The Hangover|👰🤵🇳🇬=The Wedding Party|👑✈️🇺🇸=Coming to America|👠😈👜=The Devil Wears Prada
👱‍♀️⚖️🩷=Legally Blonde|🩷👱‍♀️🏠=Barbie|🎤🌟🎸=A Star Is Born|💃🎹🌃=La La Land
🥁🎼😡=Whiplash|🎭👻🎵=The Phantom of the Opera`);
  for (const [e,title] of emojiFilms){
    add("emoji","Guess the movie!",title,emojiFilms.map(row => row[1]),{e});
  }

  set("food","Which country is especially known for {}?",`
jollof-style thieboudienne=Senegal|injera and doro wat=Ethiopia|bobotie=South Africa|koshari=Egypt
Marrakesh-style tagine=Morocco|waakye=Ghana|banga soup and starch=Nigeria|Zanzibar pizza=Tanzania
pho=Vietnam|pad thai=Thailand|nasi goreng and rendang=Indonesia|adobo and halo-halo=Philippines
Peking duck=China|tonkotsu ramen=Japan|bibimbap=South Korea|masala dosa=India
hoppers and kottu roti=Sri Lanka|lahmacun and İskender kebab=Turkey|chelo kebab=Iran|mansaf=Jordan
Neapolitan pizza=Italy|coq au vin=France|Wiener schnitzel=Austria|haggis=Scotland
Bavarian pretzels=Germany|stroopwafels=Netherlands|pastéis de nata=Portugal|patatas bravas=Spain
smørrebrød=Denmark|ghormeh sabzi=Iran|souvlaki=Greece|cheese fondue from the Alps=Switzerland
tacos al pastor=Mexico|jerk chicken=Jamaica|feijoada with farofa=Brazil|ceviche from Lima=Peru
doubles with curried chickpeas=Trinidad and Tobago|asado and chimichurri=Argentina|Nanaimo bars=Canada|New Orleans gumbo=United States`);
  set("food","Which ingredient is traditionally used to make {}?",`
akara=Black-eyed beans|garri=Cassava|amala isu=Yam flour|dodo, the sweet fried side dish=Plantain
tuwo shinkafa=Rice|ogbono soup’s signature thickener=Wild mango kernels|kulikuli=Groundnuts|ofada rice’s ayamase sauce base=Green peppers
miso paste’s main bean base=Soybeans|hummus=Chickpeas|tahini=Sesame seeds|marzipan=Almonds
polenta=Maize|sauerkraut=Cabbage|maple syrup=Maple sap|traditional pesto’s green base=Basil
tofu=Soybeans|risotto=Rice|traditional French fries=Potatoes|tempeh=Soybeans
popcorn=Maize|soba noodles’ signature flour=Buckwheat|traditional couscous=Durum wheat|raisin snacks=Grapes
prunes=Plums|the green coating on many Japanese spicy peas=Wasabi|traditional chocolate’s key flavour=Cocoa beans|traditional falafel in Egypt=Fava beans
tapioca pearls=Cassava|gin’s signature flavour=Juniper berries|Dijon’s signature condiment=Mustard seeds|traditional ketchup’s red base=Tomatoes`);
  set("food","Which cooking term means to {}?",`
cook gently just below boiling=Simmer|briefly boil then rapidly cool=Blanch|cook in hot vapour=Steam|cook submerged in hot oil=Deep-fry
brown the surface over high heat=Sear|cut into small cubes=Dice|cut into thin matchsticks=Julienne|chop very finely=Mince
work dough with your hands=Knead|gently combine without deflating=Fold|beat air in with a wire tool=Whisk|soak in a seasoned liquid=Marinate
remove the outer skin=Peel|pass dry ingredients through a mesh=Sift|scrape browned bits up with liquid=Deglaze|thicken a sauce by evaporation=Reduce`);

  set("ball","Who won the {} men’s FIFA World Cup?",`
1934=Italy|1938=Italy|1950=Uruguay|1954=Germany|1958=Brazil|1962=Brazil|1966=England|1970=Brazil|1974=Germany|1978=Argentina
1982=Italy|1986=Argentina|1990=Germany|1994=Brazil|1998=France|2002=Brazil|2006=Italy|2010=Spain|2014=Germany|2018=France`);
  set("ball","Which national team did {} represent at senior level?",`
Didier Drogba=Ivory Coast|Samuel Eto’o=Cameroon|Jay-Jay Okocha=Nigeria|Sadio Mané=Senegal|Mohamed Salah=Egypt
Michael Essien=Ghana|Riyad Mahrez=Algeria|Achraf Hakimi=Morocco|Pierre-Emerick Aubameyang=Gabon|George Weah=Liberia
Victor Osimhen=Nigeria|Yaya Touré=Ivory Coast|Asamoah Gyan=Ghana|Nwankwo Kanu=Nigeria|Asisat Oshoala=Nigeria
Marta=Brazil|Alex Morgan=United States|Sam Kerr=Australia|Ada Hegerberg=Norway|Alexia Putellas=Spain
Luka Modrić=Croatia|Kevin De Bruyne=Belgium|Son Heung-min=South Korea|Robert Lewandowski=Poland|Erling Haaland=Norway
Zlatan Ibrahimović=Sweden|Luis Suárez=Uruguay|James Rodríguez=Colombia|Gareth Bale=Wales|Harry Kane=England
Zinedine Zidane=France|Francesco Totti=Italy|Andrés Iniesta=Spain|Mesut Özil=Germany|Ruud Gullit=Netherlands
Alphonso Davies=Canada|Keylor Navas=Costa Rica|Shinji Kagawa=Japan|Claudio Bravo=Chile|Henrikh Mkhitaryan=Armenia`);
  set("ball","Which club plays home matches at {}?",`
Anfield=Liverpool|Old Trafford=Manchester United|Stamford Bridge=Chelsea|the Emirates Stadium=Arsenal
the Etihad Stadium in Manchester=Manchester City|St James’ Park in Newcastle=Newcastle United|Villa Park=Aston Villa|Elland Road=Leeds United
Craven Cottage=Fulham|Selhurst Park=Crystal Palace|Molineux=Wolverhampton Wanderers|the City Ground=Nottingham Forest
the Santiago Bernabéu=Real Madrid|the Parc des Princes=Paris Saint-Germain|Signal Iduna Park=Borussia Dortmund|the Allianz Arena in Munich=Bayern Munich
Celtic Park=Celtic|Ibrox=Rangers|the Johan Cruyff Arena=Ajax|Estádio da Luz=Benfica
Estádio do Dragão=Porto|La Bombonera=Boca Juniors|the Diego Armando Maradona stadium in Naples=Napoli|the Ramón Sánchez Pizjuán Stadium=Sevilla`);

  // Number options are close to the solution, without duplicate choices.
  function numeric(c, q, n, step=1){
    add(c,q,String(n),[-3,-2,-1,1,2,3].map(i=>n+step*i).filter(v=>v>=0).map(String));
  }
  for(let i=1;i<=10;i++){
    const a=12+7*i, b=4+i;
    numeric("math",`${a} + ${b*3} = ?`,a+b*3);
    numeric("math",`${a*3} − ${b} = ?`,a*3-b);
    numeric("math",`${b} × ${i+6} = ?`,b*(i+6),b);
    numeric("math",`${b*(i+9)} ÷ ${b} = ?`,i+9);
    numeric("math",`What is ${i*5}% of ${20*b}?`,i*b,5);
    numeric("math",`What is ${b} squared?`,b*b,b);
    numeric("math",`What is the average of ${a-3} and ${a+3}?`,a);
    numeric("math",`What is ¾ of ${4*a}?`,3*a,3);
    numeric("math",`${a} + ${b} × 3 = ?`,a+b*3,2);
    numeric("math",`If 2x + ${b} = ${2*a+b}, what is x?`,a);
  }
  const wordGroups = [
    "lemon plums mango grape peach berry apple guava olive prune",
    "winter summer spring breeze cloudy shower storms frosty sunset autumn",
    "piano drums flute banjo cello viola organ music brass choir",
    "pencil rubber folder poster eraser marker lesson school binder crayon",
    "planet rocket meteor galaxy cosmos crater saturn nebula europa uranus",
    "tiger zebra horse rhino whale otter mouse goose shark snake",
    "castle garden bridge forest island valley desert canyon meadow jungle",
    "yellow orange purple violet silver indigo maroon golden salmon copper",
    "butter cheese chilli pepper ginger garlic tomato carrot potato cookie",
    "basket mirror bucket pillow carpet kettle drawer fridge bottle window"
  ];
  for(const group of wordGroups){
    const words=group.split(" ");
    for(const answer of words){
      let clue;
      do { clue=shuffle([...answer]).join(""); } while(words.includes(clue));
      add("words",`Unscramble “${clue.toUpperCase()}”`,answer,words);
    }
  }

  // A mixture of riddles, sequences and short logic puzzles.
  for(const line of `
What has keys and pedals but opens no doors?=Piano|Map|Clock|Book
What gets wetter as it dries you?=Towel|Sun|Fan|Fire
What has a face and two hands but no arms?=Clock|Glove|Chair|Mirror
What has teeth but cannot bite?=Comb|Tiger|Dog|Shark
What has a neck but no head and holds a drink?=Bottle|Fork|Plate|Table
What has a thumb and four fingers but no bones?=Glove|Shoe|Hat|Sock
What can go around the world stuck to the corner of an envelope?=Stamp|Plane|Suitcase|Compass
What has cities and rivers but no people or water?=Map|Island|Aquarium|Farm
What belongs to you but others usually say it more?=Your name|Your shadow|Your shoe|Your wallet
What breaks when you speak in a quiet room?=Silence|Glass|Time|Light
What gets bigger the more earth you remove from it?=Hole|Hill|Mountain|Sandcastle
What comes once in minute, twice in moment and never in hour?=M|T|E|U
What starts and ends with E and can hold a letter?=Envelope|Engine|Eagle|Eye
What is full of holes but still holds water?=Sponge|Sieve|Net|Fork
What has a spine and pages but no bones?=Book|Snake|Fish|Tree
What has one eye and pulls thread through fabric?=Needle|Button|Pin|Scissors
What repeats your words without a mouth?=Echo|Shadow|Mirror|Compass
What goes up every birthday and never goes down?=Age|Height|Weight|Temperature
Which word becomes shorter when you add two letters?=Short|Small|Long|Brief
What can you catch but never throw?=A cold|A ball|A frisbee|A stone
You pass the runner in second place. Where are you now?=Second|First|Third|Last
How many months have at least 28 days?=12|1|2|11
A rooster lays an egg on a roof. Which way does it roll?=Roosters do not lay eggs|Left|Right|Straight down
Which weighs more, a kilo of feathers or a kilo of iron?=They weigh the same|Iron|Feathers|It depends on colour
You take 3 apples from a bowl of 7. How many did you take?=3|4|7|10
How many times can you subtract 5 from 25 before the starting number changes?=Once|Twice|Five times|Never
Two fathers and two sons share three pies, one each. How many people are there?=3|4|5|6
How many edges does a cube have?=12|6|8|24
How many corners does a cube have?=8|4|6|12
How many squares of all sizes are in a 2 by 2 grid?=5|4|6|8
How many squares of all sizes are in a 3 by 3 grid?=14|9|10|12
What is the smaller angle between clock hands at 3 o’clock?=90°|30°|60°|180°
If yesterday was Friday, what day is tomorrow?=Sunday|Saturday|Monday|Thursday
What day is 10 days after Monday?=Thursday|Friday|Wednesday|Sunday
Which word reads the same backwards?=Level|Lemon|Lever|Liver
Which number is not prime?=21|17|19|23
Which shape has no straight sides?=Circle|Triangle|Hexagon|Square
How many pairs can you make from 12 socks if all match?=6|4|12|24
A dozen eggs minus a quarter of the dozen leaves how many?=9|3|6|8
How many letters are in the words “the alphabet”, ignoring spaces?=11|26|8|12`.trim().split("\n")){
    const [q,options]=line.split("=");
    const [answer,...others]=options.split("|");
    add("brain",q,answer,others);
  }
  for(let i=1;i<=8;i++){
    const seq = fn => numeric("brain",`What comes next? ${[0,1,2,3].map(fn).join(", ")}, …`,fn(4),i);
    seq(n=>i+2*n*(i+1));
    seq(n=>(i+1)*2**n);
    seq(n=>100-i-n*(i+2));
    seq(n=>i+n*(n+1));
  }
  for (const [q,n] of [
      ["Three spiders and one ant have how many legs in total?",30],
      ["A farm has 4 hens and 3 goats. How many legs in total?",20],
      ["Six friends each shake hands once with every other friend. How many handshakes?",15],
      ["How many times does the digit 5 appear when writing 1 to 59?",16],
      ["You fold paper in half four times. How many layers do you have?",16],
      ["How many straight cuts divide a log into 9 pieces without stacking?",8],
      ["A snail climbs 3 m daily and slips 1 m nightly. On which day does it reach 9 m?",4],
      ["How many faces are hidden between four cubes stacked in a tower?",6],
      ["A clock strikes 4 times in 6 seconds. How many seconds from the first to sixth strike?",10],
      ["How many minutes pass from 11:45 am to 12:20 pm?",35],
      ["How many full weeks are in 100 days?",14],
      ["What hour is it 17 hours after 10 am, on a 12-hour clock?",3],
      ["How many months make up three quarters of a year?",9],
      ["How many hours are in two and a half days?",60],
      ["A bus comes every 12 minutes from 8 am. How many arrive by 9 am, including both ends?",6],
      ["How many minutes does the minute hand take to turn 270 degrees?",45]
  ]) numeric("brain",q,n);

  // The order matches wildlife/20.jpg through wildlife/199.jpg.
  const photos = `
Leopard|Cheetah|Jaguar|Tiger|Lion|Cougar
Bobcat|Serval|Caracal|Red fox|Coyote|Grey wolf
African wild dog|Arctic fox|Raccoon|Striped skunk|European badger|Sea otter
Polar bear|Brown bear|Koala|Wombat|Kangaroo|Echidna
Tasmanian devil|Beaver|Porcupine|Hedgehog|Chipmunk|Marmot
Moose|Reindeer|Wildebeest|Warthog|Gazelle|Impala
Mountain goat|Bighorn sheep|Dromedary|White rhino|Hippopotamus|Plains zebra
African elephant|Gorilla|Chimpanzee|Orangutan|Baboon|Sloth
Howler monkey|Sea lion|Manatee|Orca|Bottlenose dolphin|Whale shark
Manta ray|Clownfish|Lionfish|Moray eel|Seahorse|Sunfish
Cuttlefish|Octopus|Horseshoe crab|Sea cucumber|Komodo dragon|Iguana
Chameleon|Gecko|King cobra|Rattlesnake|Alligator|Snapping turtle
Flamingo|Pelican|Kingfisher|Woodpecker|Bald eagle|Barn owl
Roadrunner|Emu|Ostrich|Peacock|Macaw|Osprey
Peregrine falcon|Great blue heron|Praying mantis|Ladybird|Bullfrog|Green sea turtle
Ocelot|Margay|Canada lynx|Pallas’s cat|Jaguarundi|Grey fox
Bat-eared fox|Black-backed jackal|Dhole|Coati|Kinkajou|Ringtail
Fisher|Wolverine|Stoat|American mink|Pine marten|Banded mongoose
Aardvark|Rock hyrax|Quokka|Numbat|Greater bilby|Sugar glider
Virginia opossum|Pika|Nutria|Muskrat|Agouti|Patagonian mara
Springhare|Blackbuck|Springbok|Greater kudu|Nyala|Gemsbok
Sable antelope|Waterbuck|Hartebeest|Klipspringer|Pronghorn|Musk ox
Alpine ibex|Chamois|Gaur|Banteng|Collared peccary|Guanaco
Grévy’s zebra|Mandrill|Gelada|Japanese macaque|Golden lion tamarin|Common marmoset
White-handed gibbon|Indri|Sifaka|Dugong|Grey seal|Harbour seal
Leopard seal|Nurse shark|Blue tang|Mandarinfish|Leafy seadragon|Blue glaucus
Mantis shrimp|Coconut crab|Marine iguana|Gila monster|Thorny devil|Tuatara
Gharial|Secretarybird|Hoopoe|Kookaburra|Kea|Resplendent quetzal
Magnificent frigatebird|Luna moth|Gannet|Kestrel|Red-eyed tree frog|Fossa
Giant salamander|Tamandua|Bushbuck|Puff adder|Harpy eagle|European roller`.trim().split(/[|\n]/);
  const pools = [
    "Leopard,Cheetah,Jaguar,Tiger,Lion,Cougar,Bobcat,Serval,Caracal,Snow leopard,Ocelot,Margay,Canada lynx,Pallas’s cat,Jaguarundi,Fossa",
    "Red fox,Coyote,Grey wolf,African wild dog,Arctic fox,Grey fox,Kit fox,Bat-eared fox,Black-backed jackal,Dhole,Aardwolf",
    "Raccoon,Striped skunk,European badger,Sea otter,Polar bear,Brown bear,Giant panda,Coati,Kinkajou,Ringtail,Fisher,Wolverine,Stoat,American mink,Pine marten,Honey badger,Banded mongoose,Binturong",
    "Koala,Wombat,Kangaroo,Platypus,Echidna,Tasmanian devil,Quokka,Numbat,Greater bilby,Sugar glider,Virginia opossum",
    "Beaver,Porcupine,Hedgehog,Chipmunk,Marmot,Prairie dog,Pika,Nutria,Muskrat,Agouti,Patagonian mara,Springhare",
    "Moose,Reindeer,Wildebeest,Warthog,Gazelle,Impala,Mountain goat,Bighorn sheep,Yak,Dromedary,Blackbuck,Springbok,Greater kudu,Nyala,Eland,Gemsbok,Sable antelope,Waterbuck,Hartebeest,Klipspringer,Pronghorn,Musk ox,Alpine ibex,Chamois,Takin,Gaur,Banteng,Collared peccary,Guanaco,Onager,Bushbuck",
    "White rhino,Hippopotamus,African elephant,Black rhino,Pygmy hippo,Asian elephant,Mountain zebra,Wild ass,Water buffalo",
    "Plains zebra,Mountain zebra,Wild ass,Onager,Grévy’s zebra",
    "Gorilla,Chimpanzee,Orangutan,Baboon,Sloth,Howler monkey,Mandrill,Gelada,Japanese macaque,Golden lion tamarin,Common marmoset,White-handed gibbon,Indri,Sifaka,Tarsier",
    "Sea lion,Elephant seal,Grey seal,Harbour seal,Leopard seal,Walrus",
    "Manatee,Orca,Humpback whale,Bottlenose dolphin,Dugong,Beluga,Narwhal,Harbour porpoise",
    "Whale shark,Manta ray,Hammerhead shark,Clownfish,Lionfish,Moray eel,Seahorse,Sunfish,Basking shark,Nurse shark,Spotted eagle ray,Blue tang,Mandarinfish,Leafy seadragon",
    "Cuttlefish,Octopus,Horseshoe crab,Hermit crab,Sea cucumber,Blue glaucus,Nautilus,Mantis shrimp,Coconut crab",
    "Komodo dragon,Iguana,Chameleon,Gecko,Alligator,Snapping turtle,Marine iguana,Gila monster,Thorny devil,Tuatara,Gharial,Matamata,Bullfrog,Horned lizard,Red-eyed tree frog,Green sea turtle,Giant salamander",
    "King cobra,Rattlesnake,Puff adder,Boa constrictor,Gaboon viper,Green mamba,Coral snake,Reticulated python",
    "Flamingo,Pelican,Kingfisher,Woodpecker,Bald eagle,Barn owl,Roadrunner,Secretarybird,Hoopoe,Kookaburra,Kea,Resplendent quetzal,Magnificent frigatebird,Emu,Ostrich,Peacock,Macaw,Osprey,Peregrine falcon,Great blue heron,Sandhill crane,Gannet,Rhea,Kestrel,Anhinga,Harpy eagle,Golden pheasant,European roller,Red-legged seriema,Hamerkop,Marabou stork",
    "Praying mantis,Ladybird,Luna moth,Grasshopper,Cicada,Dragonfly,Stag beetle,Lacewing",
    "Aardvark,Rock hyrax,Tamandua,Pangolin,Giant anteater,Wombat",
  ].map(group => group.split(","));
  photos.forEach((answer,i) => {
    const pool = pools.find(options => options.includes(answer));
    add(i < 90 ? "animalsM" : "animalsH", "Which animal is this?", answer, pool, {animal:i+20});
  });
}
