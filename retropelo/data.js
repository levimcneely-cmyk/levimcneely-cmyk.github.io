// Rosters: 2026 Tour de France line-ups, plus each team's 2026 Giro and Vuelta riders.
// Rider line: name;nation;age in 2026;ratings (climb hill sprint tt cobble recovery) or type+level.
// Types: C climber, P puncheur, S sprinter, K classics, T time trialist, R rouleur.
const TEAMS=[
["UAE","UAE Team Emirates-XRG","#f4f4f4","#e2231a",`Tadej Pogačar;SLO;27;99 99 84 93 97 98
Isaac del Toro;MEX;22;94 93 80 85 68 91
Felix Großschartner;AUT;32;C77
Brandon McNulty;USA;28;84 82 62 89 60 84
Nils Politt;GER;32;58 70 72 82 86 84
Florian Vermeersch;BEL;27;60 76 78 82 90 80
Tim Wellens;BEL;35;78 86 74 80 82 82
Adam Yates;GBR;33;88 84 58 76 40 85
João Almeida;POR;28;93 84 60 89 45 94
Jay Vine;AUS;30;89 80 50 88 40 80
Jhonatan Narváez;ECU;29;80 89 80 74 74 82
Marc Soler;ESP;32;84 79 50 77 40 84
Jan Christen;SUI;21;82 86 72 78 60 78
António Morgado;POR;22;72 84 78 78 82 76
Pavel Sivakov;FRA;29;C82
Mikkel Bjerg;DEN;27;T83
Igor Arrieta;ESP;23;C78
Pablo Torres;ESP;20;C80
Kevin Vermaerke;USA;25;P77
Domen Novak;SLO;31;C75
Ivo Oliveira;POR;29;T77`],
["TVL","Team Visma | Lease a Bike","#ffd400","#1a1a1a",`Jonas Vingegaard;DEN;29;97 90 62 92 45 97
Edoardo Affini;ITA;29;50 66 66 88 78 82
Bruno Armirail;FRA;32;T85
Victor Campenaerts;BEL;34;72 80 66 84 80 86
Per Strand Hagenes;NOR;22;66 82 80 80 89 78
Matteo Jorgenson;USA;27;88 88 74 85 87 89
Sepp Kuss;USA;31;89 80 40 64 35 91
Davide Piganzoli;ITA;23;85 80 58 78 40 84
Wout van Aert;BEL;31;80 88 91 90 95 90
Matthew Brennan;GBR;21;64 84 92 74 85 74
Christophe Laporte;FRA;33;66 82 86 80 90 82
Ben Tulett;GBR;24;83 88 72 74 60 80
Jørgen Nordhagen;NOR;21;86 80 52 80 45 80
Steven Kruijswijk;NED;39;C78
Wilco Kelderman;NED;35;C79
Bart Lemmen;NED;30;C76
Timo Kielich;BEL;26;K78
Tim Rex;BEL;22;T74`],
["RBH","Red Bull-BORA-hansgrohe","#12284b","#e4002b",`Remco Evenepoel;BEL;26;94 95 76 98 80 92
Mattia Cattaneo;ITA;35;C78
Nico Denz;GER;32;R78
Jai Hindley;AUS;30;90 83 58 76 40 91
Florian Lipowitz;GER;25;92 86 60 88 45 92
Jan Tratnik;SLO;36;T80
Tim van Dijke;NED;26;58 80 82 78 88 78
Maxim Van Gils;BEL;26;80 89 80 72 55 78
Primož Roglič;SLO;36;92 90 82 90 50 90
Giulio Pellizzari;ITA;22;90 85 62 78 45 87
Luke Tuckwell;AUS;21;86 80 56 82 45 82
Finn Fisher-Black;NZL;24;82 86 76 82 60 79
Aleksandr Vlasov;---;30;86 82 50 78 40 84
Jordi Meeus;BEL;27;S87
Gianni Vermeersch;BEL;33;K84
Gianni Moscon;ITA;32;R79
Mick van Dijke;NED;26;K80
Callum Thornley;GBR;24;T80
Giovanni Aleotti;ITA;26;C77
Frederik Wandahl;DEN;24;P77
Ben Zwiehoff;GER;32;C74`],
["LTK","Lidl-Trek","#1d3fbb","#ffe100",`Juan Ayuso;ESP;23;91 88 72 90 45 87
Derek Gee-West;CAN;28;88 84 66 88 70 90
Mads Pedersen;DEN;30;72 87 92 84 94 91
Quinn Simmons;USA;25;78 86 76 80 82 82
Mattias Skjelmose;DEN;25;90 92 74 87 60 89
Toms Skujiņš;LAT;35;72 83 74 78 85 80
Mathias Vacek;CZE;23;78 84 82 88 84 82
Carlos Verona;ESP;33;C78
Jonathan Milan;ITA;25;45 66 96 82 82 80
Giulio Ciccone;ITA;31;87 89 66 70 40 85
Thibau Nys;BEL;23;76 90 84 68 66 74
Matteo Sobrero;ITA;28;T81
Tim Torn Teutenberg;GER;23;S83
Simone Consonni;ITA;31;S78
Lennard Kämna;GER;29;C82
Patrick Konrad;AUT;34;C77
Jacopo Mosca;ITA;33;R74
Mathias Norsgaard;DEN;29;T77
Julien Bernard;FRA;34;C74
Max Walscheid;GER;32;R75
Amanuel Ghebreigzabhier;ERI;31;C73`],
["EFE","EF Education-EasyPost","#ff4fa0","#2a2f8f",`Richard Carapaz;ECU;33;91 90 70 78 45 92
Kasper Asgreen;DEN;31;66 80 76 85 88 82
Alex Baudin;FRA;25;C79
Ben Healy;IRL;25;85 91 72 81 58 88
Sean Quinn;USA;26;P78
Georg Steinhauser;GER;24;86 80 55 79 40 84
Michael Valgren;DEN;34;74 82 72 75 80 80
Max Walker;GBR;24;T77
Markel Beloki;ESP;20;C81
Darren Rafferty;IRL;23;C79
Jefferson A. Cepeda;ECU;27;C80
Vincenzo Albanese;ITA;29;P82
Madis Mihkels;EST;22;S83
Samuele Battistella;ITA;27;P78
James Shaw;GBR;30;C74
Alastair MacKellar;AUS;25;R72
Jardi van der Lee;NED;24;C74
Juan Felipe Rodríguez;COL;25;C74`],
["DCT","Decathlon CMA CGM Team","#0f7fd6","#ffffff",`Paul Seixas;FRA;19;94 94 76 91 60 90
Tiesj Benoot;BEL;32;80 85 72 78 85 85
Cees Bol;NED;30;S80
Daan Hoole;NED;27;T84
Olav Kooij;NED;24;48 74 94 72 74 78
Aurélien Paret-Peintre;FRA;30;C82
Nicolas Prodhomme;FRA;29;C83
Matthew Riccitello;USA;24;87 78 45 74 35 86
Felix Gall;AUT;28;92 84 45 74 35 90
Tobias Lund Andresen;DEN;23;56 80 91 72 82 77
Léo Bisiaux;FRA;21;85 80 55 76 45 81
Gregor Mühlberger;AUT;32;C79
Johannes Staune-Mittet;NOR;24;C79
Oliver Naesen;BEL;35;K78
Callum Scotson;AUS;30;T78
Jordan Labrosse;FRA;23;C74
Sander De Pestel;BEL;27;K75
Tord Gudmestad;NOR;25;S81
Rasmus Søjberg Pedersen;DEN;23;T75
Oscar Chamberlain;AUS;21;T76`],
["XAT","XDS Astana Team","#16b3d8","#f2c300",`Sergio Higuita;COL;28;84 85 74 70 40 80
Davide Ballerini;ITA;31;K82
Aaron Gate;NZL;35;S78
Max Kanter;GER;28;S86
Harold Tejada;COL;29;84 80 50 78 40 83
Mike Teunissen;NED;33;58 78 85 78 85 78
Simone Velasco;ITA;30;P82
Nicolas Vinokurov;KAZ;24;P73
Christian Scaroni;ITA;28;83 87 72 70 45 81
Alberto Bettiol;ITA;32;74 84 74 78 86 78
Lorenzo Fortunato;ITA;30;C84
Diego Ulissi;ITA;36;P81
Harold Martín López;ECU;25;C81
Henok Mulubrhan;ERI;26;P79
Cristián Rodríguez;ESP;31;C78
Yevgeniy Fedorov;KAZ;26;R78
Alessandro Romele;ITA;22;R76
Matteo Malucelli;ITA;32;S82
Guillermo Thomas Silva;URU;24;P78
Darren van Bekkum;NED;24;C74
Victor Langellotti;MON;31;C76
Arjen Livyns;BEL;31;R73`],
["TBV","Bahrain Victorious","#0a2a5e","#f39a1e",`Lenny Martinez;FRA;22;92 88 60 74 35 88
Phil Bauhaus;GER;31;S86
Damiano Caruso;ITA;38;82 76 45 79 40 86
Kamil Gradek;POL;35;T75
Matej Mohorič;SLO;31;72 86 80 80 86 85
Robert Stannard;AUS;27;P76
Antonio Tiberi;ITA;25;88 80 52 89 40 86
Vlad Van Mechelen;BEL;22;K78
Santiago Buitrago;COL;26;88 87 66 74 40 85
Alec Segaert;BEL;23;58 78 70 89 82 80
Pello Bilbao;ESP;36;80 82 66 80 45 82
Edoardo Zambanini;ITA;25;P80
Attila Valter;HUN;28;P79
Afonso Eulálio;POR;24;83 80 50 72 40 83
Fran Miholjević;CRO;23;T78
Matevž Govekar;SLO;26;S82
Pau Miquel;ESP;25;S80
Jakob Omrzel;SLO;20;C79
Roman Ermakov;SLO;21;K75
Mathijs Paasschens;NED;30;R74`],
["IGD","Netcompany INEOS","#1b1e2e","#ff5a1f",`Egan Bernal;COL;29;88 83 50 76 42 87
Thymen Arensman;NED;26;88 80 50 86 40 88
Tobias Foss;NOR;29;78 74 50 86 50 82
Filippo Ganna;ITA;29;62 80 84 97 90 85
Dorian Godon;FRA;30;66 85 88 75 70 80
Michał Kwiatkowski;POL;36;72 80 72 77 76 79
Joshua Tarling;GBR;22;48 70 70 94 84 78
Kévin Vauquelin;FRA;25;86 88 68 87 55 85
Oscar Onley;GBR;23;90 88 66 80 42 88
Carlos Rodríguez;ESP;25;87 80 50 81 40 86
Magnus Sheffield;USA;24;76 80 66 85 78 80
Axel Laurance;FRA;25;68 86 85 70 66 76
Ben Turner;GBR;27;62 80 83 76 83 78
Jack Haig;AUS;32;C81
Embret Svestad-Bårdseng;NOR;23;C78
Lucas Hamilton;AUS;30;C77
Connor Swift;GBR;30;R77`],
["SOQ","Soudal Quick-Step","#1f5fd0","#ffffff",`Tim Merlier;BEL;33;40 66 97 68 82 78
Pascal Eenkhoorn;NED;29;R77
Valentin Paret-Peintre;FRA;25;86 83 52 70 35 82
Jasper Stuyven;BEL;34;58 80 80 79 91 82
Dylan van Baarle;NED;34;64 76 66 80 84 78
Bert Van Lerberghe;BEL;33;S74
Ilan Van Wilder;BEL;26;84 81 55 87 45 82
Louis Vervaeke;BEL;32;C76
Paul Magnier;FRA;22;48 78 93 70 82 74
Mikel Landa;ESP;36;85 79 40 70 35 84
Ethan Hayter;GBR;27;62 80 84 87 72 75
Filippo Zana;ITA;27;C80
Steff Cras;BEL;30;C77
Alberto Dainese;ITA;28;S82
Dries Van Gestel;BEL;31;K80
Gianmarco Garofoli;ITA;23;C77
Andrea Raccagni Noviero;ITA;22;T76
Fabio Van den Bossche;BEL;25;R76
Ayco Bastiaens;BEL;29;R71`],
["APT","Alpecin-Premier Tech","#123c8c","#6fd0f5",`Mathieu van der Poel;NED;31;76 94 91 85 98 89
Ramses Debruyne;BEL;23;C76
Silvan Dillier;SUI;35;R77
Tim Marsman;NED;25;K76
Jasper Philipsen;BEL;28;46 74 96 72 90 82
Edward Planckaert;BEL;31;K76
Jonas Rickaert;BEL;32;K75
Emiel Verstrynge;BEL;24;P77
Kaden Groves;AUS;27;52 78 90 72 78 82
Francesco Busatto;ITA;23;P79
Gal Glivar;SLO;24;P77
Luca Vergallito;ITA;28;C75
Tobias Bayer;AUT;26;C74
Jensen Plowright;AUS;25;S80
Johan Price-Pejtersen;DEN;26;T80
Sente Sentjens;BEL;20;S76
Michael Gogl;AUT;31;R75
Lindsay De Vylder;BEL;31;K74
Hugo Houle;CAN;35;R74
Jonas Geens;BEL;27;R71`],
["JAY","Team Jayco AlUla","#2b2f9e","#ff7a59",`Ben O'Connor;AUS;30;89 82 50 77 38 89
Pascal Ackermann;GER;32;S85
Luke Durbridge;AUS;35;T78
Felix Engelhardt;GER;25;P79
Michael Matthews;AUS;35;66 86 88 76 74 80
Kelland O'Brien;AUS;28;T77
Luke Plapp;AUS;25;85 79 50 88 50 83
Mauro Schmid;SUI;26;80 89 78 83 66 84
Paul Double;GBR;30;C82
Andrea Vendrame;ITA;31;P81
Koen Bouwman;NED;32;C78
Alessandro Covi;ITA;27;P79
Alan Hatherly;RSA;30;C77
Asbjørn Hellemose;DEN;27;C76
Finlay Pickering;GBR;23;C76
Rudy Porter;AUS;25;C75
Hamish McKenzie;AUS;21;T78
Robert Donaldson;GBR;24;S78
Christopher Juul-Jensen;DEN;36;R73
Jasha Sütterlin;GER;33;T73`],
["UXM","Uno-X Mobility","#e8202a","#ffd23c",`Tobias Halland Johannessen;NOR;26;89 87 70 76 40 88
Jonas Abrahamsen;NOR;30;62 80 78 78 84 85
Anthon Charmig;DEN;28;P81
Magnus Cort;DEN;33;72 86 85 78 76 82
Anders Halland Johannessen;NOR;26;C79
Anders Skaarseth;NOR;31;R76
Torstein Træen;NOR;30;C82
Søren Wærenskjold;NOR;26;50 74 90 87 87 80
Andreas Leknessund;NOR;27;82 81 58 82 50 82
Fredrik Dversnes;NOR;29;66 82 76 76 80 80
Andreas Kron;DEN;28;P81
Rasmus Tiller;NOR;30;K82
Johannes Kulset;NOR;22;C79
Martin Tjøtta;NOR;25;C76
Markus Hoelgaard;NOR;31;R76
Erlend Blikra;NOR;29;S80
Simon Dalby;DEN;25;C74
Ådne Holter;NOR;25;R74
Sakarias Koller Løland;NOR;24;K74`],
["NSN","NSN Cycling Team","#f7f7f7","#00a19a",`Biniam Girmay;ERI;26;60 84 93 74 84 80
Lewis Askey;GBR;25;K81
George Bennett;NZL;36;C75
Marco Frigo;ITA;26;82 80 48 78 40 81
Matis Louvel;FRA;26;K78
Krists Neilands;LAT;31;P80
Jake Stewart;GBR;26;S83
Tom Van Asbroeck;BEL;36;S75
Corbin Strong;NZL;26;64 85 87 72 62 77
Alessandro Pinarello;ITA;22;83 83 60 74 40 79
Ethan Vernon;GBR;25;S86
Alexey Lutsenko;KAZ;33;77 81 66 77 70 78
Jan Hirt;CZE;35;C78
Nick Schultz;AUS;32;P79
Moritz Kretschy;GER;23;C74
Hugo Hofstetter;FRA;32;S79
Dion Smith;NZL;33;P74
Ryan Mullen;IRL;31;T77
Pau Martí;ESP;21;P76
Floris Van Tricht;BEL;25;K73`],
["MOV","Movistar Team","#0b3a66","#5ad1ff",`Cian Uijtdebroeks;BEL;23;88 80 45 78 35 85
Pablo Castrillo;ESP;25;83 82 52 74 50 83
Jefferson A. Cepeda Hernández;ECU;30;C77
Raúl García Pierna;ESP;25;78 76 60 82 55 79
Michel Heßmann;GER;25;T79
Nelson Oliveira;POR;37;T77
Javier Romo;ESP;27;80 83 66 76 55 82
Einer Rubio;COL;28;86 79 42 66 35 85
Enric Mas;ESP;31;91 85 52 78 38 90
Iván Romeo;ESP;23;74 82 72 87 72 80
Orluis Aular;VEN;29;62 82 87 72 68 78
Juan Pedro López;ESP;28;C80
Carlos Canal;ESP;25;P79
Iván García Cortina;ESP;30;K80
Lorenzo Milesi;ITA;24;T79
Jorge Arcas;ESP;34;R72`],
["LOI","Lotto Intermarché","#d8202f","#ffffff",`Arnaud De Lie;BEL;24;52 83 91 70 86 77
Huub Artz;NED;24;K79
Jenno Berckmoes;BEL;25;72 85 82 74 78 78
Lars Craps;BEL;24;C74
Liam Slock;BEL;25;P76
Lennert Van Eetvelt;BEL;25;88 87 66 72 40 82
Baptiste Veistroffer;FRA;26;R78
Georg Zimmermann;GER;28;80 87 76 72 50 80
Jarno Widar;BEL;20;86 87 66 72 42 79
Lorenzo Rota;ITA;31;P80
Steffen De Schuyteneer;BEL;21;S83
Milan Menten;BEL;29;S80
Reuben Thompson;NZL;25;C77
Jonas Rutsch;GER;28;K81
Vito Braet;BEL;25;K78
Simone Gualdi;ITA;21;P75
Roel van Sintmaartensdijk;NED;25;K74
Joshua Giddings;GBR;22;S74
Luca Van Boven;BEL;26;K73
Toon Aerts;BEL;32;R73`],
["COF","Cofidis","#e30613","#ffcb05",`Ion Izagirre;ESP;37;79 81 58 78 40 80
Piet Allegaert;BEL;31;K77
Alex Aranburu;ESP;30;66 88 84 74 72 80
Jenthe Biermans;BEL;30;K75
Milan Fretin;BEL;25;S87
Alex Kirsch;LUX;34;R76
Hugo Page;FRA;25;S79
Benjamin Thomas;FRA;30;66 80 78 82 60 77
Emanuel Buchmann;GER;33;C80
Bryan Coquard;FRA;34;S82
Sylvain Moniquet;BEL;28;C76
Alexis Renard;FRA;27;S77
Louis Rouland;FRA;23;C71
Paul Ourselin;FRA;32;P73
Sergio Samitier;ESP;30;C75`],
["PQT","Pinarello-Q36.5 Pro Cycling Team","#22222a","#c9f23d",`Tom Pidcock;GBR;27;90 95 82 76 80 88
Xabier Mikel Azparren;ESP;27;T79
Chris Harper;AUS;31;C82
Quinten Hermans;BEL;31;70 86 80 70 72 77
Damien Howson;AUS;33;C76
Xandro Meurisse;BEL;34;P80
Brent Van Moer;BEL;28;T77
Fred Wright;GBR;27;62 81 80 81 84 79
Eddie Dunbar;IRL;29;C82
Thomas Gloag;GBR;24;C81
David González;ESP;30;P79
Fabio Christen;SUI;23;P79
Matteo Moschetti;ITA;29;S82
David de la Cruz;ESP;37;C76
Mark Donovan;GBR;27;C77
Marcel Camprubí;ESP;24;P76
Milan Vader;NED;30;P77
Walter Calzoni;ITA;25;C74
Sjoerd Bax;NED;30;P74
Nickolas Zukowsky;CAN;27;R73`],
["GFC","Groupama-FDJ United","#1c3f94","#e5e9f2",`Romain Grégoire;FRA;23;78 92 82 76 60 82
Clément Berthet;FRA;29;C80
Clément Braz Afonso;FRA;26;C79
Ewen Costiou;FRA;23;78 83 70 74 55 79
Lorenzo Germani;ITA;24;R76
Guillaume Martin-Guyonnet;FRA;33;84 81 48 68 35 86
Quentin Pacher;FRA;34;P79
Clément Russo;FRA;31;K76
Valentin Madouas;FRA;30;72 83 72 75 84 80
Paul Penhoët;FRA;24;S85
Brieuc Rolland;FRA;22;C80
Rudy Molard;FRA;36;P76
Rémi Cavagna;FRA;30;T81
Rémy Rochas;FRA;30;C77
Enzo Paleni;FRA;23;T75
Bastien Tronchon;FRA;24;P78
Olivier Le Gac;FRA;33;R73
Josh Kench;NZL;25;C74
Cyril Barthe;FRA;30;P75
Johan Jacobs;SUI;29;R73`],
["TUD","Tudor Pro Cycling Team","#c8102e","#191919",`Julian Alaphilippe;FRA;34;76 86 76 72 66 80
Arvid de Kleijn;NED;32;S85
Marco Haller;AUT;35;K77
Marc Hirschi;SUI;27;80 90 78 74 58 80
Rick Pluimers;NED;25;K82
Michael Storer;AUS;29;88 80 42 72 35 86
Matteo Trentin;ITA;36;60 80 82 76 84 78
Yannis Voisard;SUI;27;C80
Marco Brenner;GER;23;80 85 68 80 55 80
Stefan Küng;SUI;32;60 76 66 91 87 83
Will Barta;USA;30;T78
Mathys Rondel;FRA;22;C80
Florian Stork;GER;29;P78
Larry Warbasse;USA;36;C73
Hannes Wilksch;GER;24;C75
Luca Mozzato;ITA;28;K81
Fabian Weiss;SUI;24;T74
Arthur Kluckers;LUX;26;R72
Roland Thalmann;SUI;33;C73
Fabian Lienhard;SUI;32;R73
Robin Froidevaux;SUI;27;R74`],
["TEN","TotalEnergies","#0b1f4d","#ff2d3f",`Jordan Jegat;FRA;27;85 81 50 74 42 87
Nicolas Breuillard;FRA;26;C74
Joris Delbove;FRA;26;C76
Alexandre Delettre;FRA;28;P79
Thibault Guernalec;FRA;29;T78
Mathis Le Berre;FRA;25;R76
Anthony Turgis;FRA;32;62 82 80 74 86 81
Mattéo Vercher;FRA;25;K77`],
["PIC","Team Picnic PostNL","#f36f21","#16224a",`Warren Barguil;FRA;34;80 80 50 66 40 81
Frits Biesterbos;NED;24;P74
Pavel Bittner;CZE;23;50 78 88 74 78 78
John Degenkolb;GER;37;48 72 78 72 81 74
Robbe Dhondt;BEL;22;P76
Niklas Märkl;GER;27;K75
Julius van den Berg;NED;29;R76
Frank van den Broek;NED;25;78 80 66 80 62 80
Casper van Uden;NED;25;S86
Chris Hamilton;AUS;31;C77
Gijs Leemreize;NED;26;C80
Guillermo Juan Martínez;COL;21;C76
Timo Roosen;NED;33;K76
Timo de Jong;NED;27;P73
Sean Flynn;GBR;26;K75
Tim Naberman;NED;27;R75
Mattia Gaffuri;ITA;27;C76
Oliver Peace;GBR;21;P73
Henri-François Renard-Haquin;FRA;23;S73`],
["CJR","Caja Rural-Seguros RGA","#0f9d58","#f5f5f5",`Fernando Gaviria;COL;31;S83
Abel Balderstone;ESP;26;C82
Sebastian Berwick;AUS;26;C79
Alex Molenaar;NED;27;P77
Joel Nicolau;ESP;28;C74
Stefano Oldani;ITA;28;P78
Jakub Otruba;CZE;28;C76
José Félix Parra;ESP;29;C78`]];
// Riders from smaller teams, available to sign without a trade.
const POOL=`Dylan Groenewegen;NED;33;S89
Wout Poels;NED;38;C79
Lukáš Kubiš;SVK;26;P80
Matyáš Kopecký;CZE;23;R76
Tomáš Kopecký;CZE;26;C74
Elmar Reinders;NED;34;R74
Diego Pablo Sevilla;ESP;30;C73
Mirco Maestri;ITA;34;R75
Giovanni Lonardi;ITA;29;S80
Thomas Pesenti;ITA;26;C75
Ludovico Crescioli;ITA;22;C75
Alessandro Tonelli;ITA;33;R73
Mattia Bais;ITA;29;C72
Filippo Magli;ITA;27;P75
Martin Marcellusi;ITA;26;P76
Manuele Tarozzi;ITA;27;R74
Vicente Rojas;CHI;24;C74
Filippo Turconi;ITA;20;P74
Luca Paletti;ITA;21;C73
Enrico Zanoncello;ITA;28;S78
Jesús Herrada;ESP;36;P78
José Manuel Díaz;ESP;31;C76
Sergio Geovani Chumil;GUA;25;C76
Mario Aparicio;ESP;26;C75
Clément Alleno;FRA;25;S74
Urko Berrade;ESP;28;C78
Iván Ramiro Sosa;COL;28;C79
Marc Brustenga;ESP;27;S76
Iñigo Elosegui;ESP;28;R73
Diego Uriarte;ESP;24;C74
Mats Wenzel;LUX;23;C74`;
// 2026 results shown on rider cards.
const RES26={"Tadej Pogačar":"1st Tour de France, 5 stages|1st Milan-San Remo|1st Tour of Flanders|1st Liège-Bastogne-Liège|2nd Paris-Roubaix|1st Strade Bianche|1st Tour de Romandie|1st Tour de Suisse","Remco Evenepoel":"2nd Tour de France, 2 stages|1st Amstel Gold Race|3rd Tour of Flanders|3rd Liège-Bastogne-Liège|1st San Sebastián|1st GP Québec","Isaac del Toro":"3rd Tour de France, 1 stage, best young rider|1st Tirreno-Adriatico|1st UAE Tour|1st Tour Auvergne-Rhône-Alpes|1st GP Montréal","Paul Seixas":"4th Tour de France|2nd Liège-Bastogne-Liège|1st La Flèche Wallonne|1st Tour of the Basque Country|2nd Strade Bianche|2nd GP Montréal","Jonas Vingegaard":"1st Giro d'Italia|1st Paris-Nice|1st Volta a Catalunya","Felix Gall":"2nd Giro d'Italia|3rd Vuelta a España","Jai Hindley":"3rd Giro d'Italia","Enric Mas":"1st Vuelta a España","Primož Roglič":"2nd Vuelta a España","Lenny Martinez":"5th Tour de France|2nd Volta a Catalunya|3rd Tour de Romandie","Mattias Skjelmose":"6th Tour de France|2nd Amstel Gold Race","Juan Ayuso":"7th Tour de France|3rd Tour Auvergne-Rhône-Alpes","Richard Carapaz":"8th Tour de France, 2 stages, mountains jersey|2nd Tour de Suisse|2nd San Sebastián","Tom Pidcock":"9th Tour de France|2nd Milan-San Remo|2nd Eschborn-Frankfurt","Jordan Jegat":"10th Tour de France","Mads Pedersen":"Tour de France points jersey, 1 stage","Wout van Aert":"1st Paris-Roubaix|3rd Milan-San Remo|2nd Dwars door Vlaanderen","Mathieu van der Poel":"2 Tour de France stages|2nd Tour of Flanders|1st Omloop Het Nieuwsblad|1st E3 Saxo Classic","Jasper Stuyven":"3rd Paris-Roubaix","Tim Merlier":"3 Tour de France stages","Olav Kooij":"1 Tour de France stage|3rd Renewi Tour","Jasper Philipsen":"1 Tour de France stage|1st Gent-Wevelgem|1st Copenhagen Sprint|1st Renewi Tour|2nd Tour of Bruges","Søren Wærenskjold":"1 Tour de France stage|3rd Dwars door Vlaanderen","Mauro Schmid":"1 Tour de France stage|2nd Tour Down Under|2nd La Flèche Wallonne","Georg Steinhauser":"3rd Paris-Nice","Matteo Jorgenson":"2nd Tirreno-Adriatico","Giulio Pellizzari":"3rd Tirreno-Adriatico","Luke Tuckwell":"2nd Tour Auvergne-Rhône-Alpes","Jay Vine":"1st Tour Down Under","Tobias Lund Andresen":"1st Cadel Evans Road Race|2nd Gent-Wevelgem|2nd Copenhagen Sprint","Matthew Brennan":"2nd Cadel Evans Road Race","Antonio Tiberi":"2nd UAE Tour","Luke Plapp":"3rd UAE Tour","Tim van Dijke":"2nd Omloop Het Nieuwsblad","Florian Vermeersch":"3rd Omloop Het Nieuwsblad|3rd E3 Saxo Classic","Florian Lipowitz":"2nd Tour of the Basque Country|2nd Tour de Romandie|3rd Volta a Catalunya","Dylan Groenewegen":"1st Tour of Bruges","Max Kanter":"3rd Tour of Bruges","Per Strand Hagenes":"2nd E3 Saxo Classic","Christophe Laporte":"3rd Gent-Wevelgem","Filippo Ganna":"1st Dwars door Vlaanderen","Tobias Halland Johannessen":"3rd Tour of the Basque Country","Ben Tulett":"3rd La Flèche Wallonne|3rd San Sebastián|3rd Eschborn-Frankfurt","Georg Zimmermann":"1st Eschborn-Frankfurt","Mathias Vacek":"3rd Tour de Suisse","Marco Brenner":"1st Tour de Pologne","Finn Fisher-Black":"2nd Tour de Pologne","Iván Romeo":"3rd Tour de Pologne","Paul Magnier":"1st Hamburg Cyclassics","Mike Teunissen":"2nd Hamburg Cyclassics","Jenno Berckmoes":"2nd Renewi Tour","Alex Aranburu":"1st Bretagne Classic","Giulio Ciccone":"2nd GP Québec","Anthon Charmig":"3rd GP Québec","Brandon McNulty":"3rd GP Montréal"};
// Stage codes: f flat, h hilly, u hilly with an uphill finish, m mountain with a summit finish, i individual TT, t team TT.
const GT={
giro:`t0`,tour:``,vuelta:``};
GT.giro=`Nessebar>Burgas 147 f|Burgas>Veliko Tarnovo 221 h|Plovdiv>Sofia 175 f|Catanzaro>Cosenza 138 f|Praia a Mare>Potenza 203 h|Paestum>Naples 142 f|Formia>Blockhaus 244 m|Chieti>Fermo 156 u|Cervia>Corno alle Scale 184 u|Viareggio>Massa 42 i|Porcari>Chiavari 195 h|Imperia>Novi Ligure 175 f|Alessandria>Verbania 189 h|Aosta>Pila 133 m|Voghera>Milan 157 f|Bellinzona>Carì 113 m|Cassano d'Adda>Andalo 202 h|Fai della Paganella>Pieve di Soligo 171 f|Feltre>Alleghe 151 m|Gemona del Friuli>Piancavallo 200 m|Rome>Rome 131 f`;
GT.tour=`Barcelona>Barcelona 19.6 t|Tarragona>Barcelona 168.5 u|Granollers>Les Angles 195.9 m|Carcassonne>Foix 181.9 h|Lannemezan>Pau 158.3 f|Pau>Gavarnie-Gèdre 186.2 m|Hagetmau>Bordeaux 175.1 f|Périgueux>Bergerac 180.4 f|Malemort>Ussel 154.6 h|Aurillac>Le Lioran 166.6 m|Vichy>Nevers 161.3 f|Magny-Cours>Chalon-sur-Saône 179.1 f|Dole>Belfort 205.8 h|Mulhouse>Le Markstein 155.3 m|Champagnole>Plateau de Solaison 183.9 m|Évian-les-Bains>Thonon-les-Bains 26.1 i|Chambéry>Voiron 174.7 f|Voiron>Orcières-Merlette 185.2 m|Gap>Alpe d'Huez 127.9 m|Le Bourg-d'Oisans>Alpe d'Huez 170.9 m|Paris>Champs-Élysées 88.7 f`;
GT.vuelta=`Monaco>Monaco 9 i|Monaco>Manosque 215.5 h|Gruissan>Font Romeu 166.7 u|Andorra la Vella>Andorra la Vella 104.9 m|Falset>Roquetes 171.1 h|Alcossebre>Castellón 176.8 h|Vall d'Alba>Valdelinares 149.9 m|Puçol>Xeraco 176.4 f|Villajoyosa>Alto de Aitana 187.5 m|Alcaraz>Elche de la Sierra 184.5 h|Cartagena>Lorca 156.1 f|Vera>Calar Alto 166.5 m|Almuñécar>Loja 193.2 h|Jaén>Sierra de la Pandera 152.7 m|Palma del Río>Córdoba 181.2 h|Cortegana>Palos de la Frontera 186 f|Dos Hermanas>Seville 189.2 f|El Puerto de Santa María>Jerez 32.5 i|Vélez-Málaga>Peñas Blancas 205.1 u|La Calahorra>Collado del Alguacil 187 m|Granada>Granada 99.4 f`;
// Paris-Nice, on the 2026 route.
GT.pn=`Achères>Carrières-sous-Poissy 171.2 f|Épône>Montargis 187 f|Cosne-Cours-sur-Loire>Pouilly-sur-Loire 23.5 t|Bourges>Uchon 195 u|Cormoranche-sur-Saône>Colombier-le-Vieux 205.4 h|Barbentane>Apt 179.3 h|Nice>Auron 138.7 m|Nice>Nice 145 h`;
// Monument sections: terrain, hardness, name (20 parts each).
const F=n=>Array(n).fill(["flat",0,""]);
const RACES=[
{id:"sb",n:"Strade Bianche",s:"Strade",m:"March",wk:6,suit:"s",km:203,fin:"flat",size:7,col:"#d8b878",segs:[...F(3),["grav",.6,"Bagnaia"],["flat",0,""],["grav",.6,"Radi"],["flat",0,""],["grav",.8,"San Martino in Grania"],["flat",0,""],["grav",1,"Monte Sante Marie"],["grav",1.1,"Monte Sante Marie"],["flat",0,""],["grav",.7,"Monteaperti"],["flat",0,""],["grav",1,"Colle Pinzuto"],["flat",0,""],["grav",1.1,"Le Tolfe"],["flat",0,""],["flat",0,""],["hill",1.2,"Via Santa Caterina"]]},
{id:"pn",n:"Paris-Nice",s:"P-N",m:"March",wk:1,gt:1,mini:1,size:7,col:"#f2c300"},
{id:"msr",mon:1,n:"Milan-San Remo",s:"MSR",m:"March",wk:1,suit:"m",km:298,fin:"flat",size:7,col:"#2f9bd6",segs:[...F(9),["hill",.5,"Passo del Turchino"],["desc",0,""],...F(3),["hill",.4,"The Capi"],["flat",0,""],["hill",.8,"Cipressa"],["flat",0,""],["hill",1.05,"Poggio"],["flat",0,"Via Roma"]]},
{id:"rvv",mon:1,n:"Tour of Flanders",s:"RVV",m:"April",wk:2,suit:"k",km:278,fin:"flat",size:7,col:"#f2c300",segs:[...F(6),["cob",.6,"Lippenhovestraat"],["hill",.7,"Oude Kwaremont"],["flat",0,""],["cob",.7,"Molenberg"],["flat",0,""],["hill",.8,"Berendries"],["cob",.9,"Oude Kwaremont"],["cob",1,"Koppenberg"],["flat",0,""],["cob",.9,"Taaienberg"],["cob",1.1,"Oude Kwaremont"],["hill",1.1,"Paterberg"],["flat",0,""],["flat",0,"Oudenaarde"]]},
{id:"pr",mon:1,n:"Paris-Roubaix",s:"P-R",m:"April",wk:1,suit:"k",km:258,fin:"flat",size:7,col:"#8a7f73",segs:[...F(6),["cob",.6,"Troisvilles"],["flat",0,""],["cob",.6,"Haveluy"],["cob",1.1,"Trouée d'Arenberg"],["flat",0,""],["cob",.7,"Hornaing"],["flat",0,""],["cob",.8,"Auchy"],["cob",1.1,"Mons-en-Pévèle"],["flat",0,""],["cob",.9,"Camphin-en-Pévèle"],["cob",1.2,"Carrefour de l'Arbre"],["flat",0,""],["flat",0,"Roubaix velodrome"]]},
{id:"lbl",mon:1,n:"Liège-Bastogne-Liège",s:"LBL",m:"April",wk:2,suit:"p",km:259,fin:"flat",size:7,col:"#c8102e",segs:[...F(5),["hill",.5,"Saint-Roch"],["flat",0,""],["hill",.7,"Mont-le-Soie"],["hill",.8,"Côte de Wanne"],["flat",0,""],["hill",.9,"Stockeu"],["hill",.8,"Col du Rosier"],["desc",0,""],["hill",.8,"Desnié"],["hill",1.3,"La Redoute"],["flat",0,""],["hill",.8,"Forges"],["hill",1.3,"Roche-aux-Faucons"],["desc",0,""],["flat",0,"Liège"]]},
{id:"giro",n:"Giro d'Italia",s:"Giro",m:"May",wk:2,gt:1,size:8,col:"#ff7fae"},
{id:"tour",n:"Tour de France",s:"Tour",m:"July",wk:5,gt:1,size:8,col:"#ffd21f"},
{id:"vuelta",n:"Vuelta a España",s:"Vuelta",m:"Aug-Sep",wk:4,gt:1,size:8,col:"#e5352b"},
{id:"wc",n:"World Championships",s:"Worlds",m:"September",wk:2,fin:"flat",size:8,col:"#ffffff"},
{id:"lom",mon:1,n:"Il Lombardia",s:"LOM",m:"October",wk:2,suit:"c",km:240,fin:"flat",size:7,col:"#c56a2d",segs:[...F(4),["hill",.8,"Madonna del Ghisallo"],["desc",0,""],["climb",.9,"Roncola"],["desc",0,""],["hill",.8,"Berbenno"],["flat",0,""],["climb",1,"Passo della Crocetta"],["desc",0,""],["climb",1,"Zambla Alta"],["desc",0,""],["flat",0,""],["climb",1.4,"Passo di Ganda"],["climb",1.5,"Passo di Ganda"],["desc",0,""],["hill",1,"Bergamo Alta"],["flat",0,"Bergamo"]]}];
const JR={FRA:["Lucas Hugo Théo Maxence Noé Bastien","Marchand Delorme Roussel Fabre Garnier Chevallet"],BEL:["Wout Lander Seppe Jarne Milan Stan","Claes Peeters Wauters De Smedt Goossens Maes"],ITA:["Matteo Lorenzo Pietro Samuele Davide Elia","Ferrari Conti Rinaldi Bassi Moretti Galli"],ESP:["Pablo Álvaro Unai Mikel Hugo Iker","Navarro Etxeberria Ruiz Ortega Lasa Molina"],NED:["Daan Sem Thijs Luuk Bram Jesse","Visser De Boer Mulder Bakker Smit Dekker"],GBR:["Oliver Harry Finley Archie Callum Noah","Whitaker Barnes Hughes Fletcher Reid Marsh"],USA:["Colby Mason Hunter Eli Wyatt Cole","Hendricks Lawson Brooks Sullivan Hayes Porter"],DEN:["Emil Magnus Oskar Villads Frederik Anton","Holm Lauridsen Bech Kjær Winther Dahl"],NOR:["Sander Iver Eirik Henrik Odin Jonas","Haugen Bakke Solberg Lien Moen Strand"],COL:["Santiago Andrés Camilo Julián Mateo Esteban","Quiroga Vargas Moreno Castaño Ríos Suárez"],SLO:["Luka Žan Nejc Tilen Jaka Anže","Kovač Zupan Kos Vidmar Hribar Golob"],AUS:["Lachlan Cooper Jack Angus Riley Darcy","Mitchell Harrington Boyd Walsh Kerr Doyle"],GER:["Jonas Felix Till Moritz Leon Emil","Krüger Brandt Vogel Seidel Lorenz Hartwig"],ERI:["Natnael Yoel Merhawi Awet Filmon Samuel","Tesfay Habte Berhane Kidane Mehari Weldu"]};
// Worlds venues through 2031 are the announced hosts. Courses are game versions; after 2031 they repeat.
const WC=[
{at:"Sallanches, France",suit:"c",km:265,note:"The Domancy climb, again and again",segs:[...F(3),["climb",.8,"Côte de Domancy"],["desc",0,""],["climb",.8,"Côte de Domancy"],["flat",0,""],["climb",.9,"Côte de Domancy"],["desc",0,""],["climb",.9,"Côte de Domancy"],["flat",0,""],["climb",1,"Côte de Domancy"],["desc",0,""],["climb",1.1,"Côte de Domancy"],["flat",0,""],["climb",1.2,"Côte de Domancy"],["desc",0,""],["climb",1.45,"Côte de Domancy"],["desc",0,""],["flat",0,"Sallanches"]]},
{at:"Abu Dhabi, UAE",suit:"f",km:260,note:"Flat and fast, one for the sprinters",segs:[...F(9),["hill",.3,""],...F(6),["hill",.35,""],...F(3)]},
{at:"Denmark",suit:"m",km:262,note:"Wind and short hills",segs:[...F(6),["hill",.5,""],["flat",0,""],["hill",.6,""],["flat",0,""],["hill",.6,""],...F(2),["hill",.7,""],["flat",0,""],["hill",.8,""],["flat",0,""],["hill",.9,""],...F(2)]},
{at:"Brussels, Belgium",suit:"k",km:264,note:"Cobbles and city hills",segs:[...F(5),["cob",.6,""],["flat",0,""],["hill",.7,""],["cob",.7,""],["flat",0,""],["hill",.8,""],["cob",.8,""],["flat",0,""],["hill",.9,""],["cob",1,""],["flat",0,""],["cob",1,""],["hill",1.1,""],...F(2)]},
{at:"Trentino, Italy",suit:"c",km:255,note:"High climbs all day",segs:[...F(4),["climb",.8,""],["desc",0,""],["climb",.9,""],["desc",0,""],["flat",0,""],["climb",1,""],["desc",0,""],["climb",1,""],["desc",0,""],["flat",0,""],["climb",1.1,""],["desc",0,""],["climb",1.3,""],["climb",1.35,""],["desc",0,""],["flat",0,"Trento"]]}];
const NATS={FRA:["France","#1f4fd0","#e5352b"],BEL:["Belgium","#6fb7e8","#1c1726"],ITA:["Italy","#2f6fd8","#ffffff"],ESP:["Spain","#d8202f","#ffd21f"],NED:["Netherlands","#ff7a1f","#ffffff"],GBR:["Great Britain","#1c2f6b","#e5352b"],USA:["USA","#23408f","#e5352b"],DEN:["Denmark","#d8202f","#ffffff"],NOR:["Norway","#c8202f","#1c2f6b"],COL:["Colombia","#ffd21f","#1f4fd0"],SLO:["Slovenia","#ffffff","#2f9e55"],AUS:["Australia","#1f8a4c","#ffd21f"],GER:["Germany","#f4f4f4","#1c1726"],ERI:["Eritrea","#2f9e55","#e5352b"],SUI:["Switzerland","#e5352b","#ffffff"],AUT:["Austria","#e5352b","#f4f4f4"],POR:["Portugal","#9c1f2f","#2f9e55"],IRL:["Ireland","#2f9e55","#ff7a1f"],POL:["Poland","#f4f4f4","#d8202f"],CZE:["Czechia","#1f4fd0","#e5352b"],ECU:["Ecuador","#ffd21f","#1c2f6b"],NZL:["New Zealand","#1c1726","#ffffff"],CAN:["Canada","#e5352b","#ffffff"],LAT:["Latvia","#8f1f2f","#ffffff"],LUX:["Luxembourg","#6fc8f0","#e5352b"],KAZ:["Kazakhstan","#35b5d8","#ffd21f"],SVK:["Slovakia","#f4f4f4","#1f4fd0"]};
const SHORT={UAE:"UAE",TVL:"Visma",RBH:"Red Bull",LTK:"Lidl-Trek",EFE:"EF",DCT:"Decathlon",XAT:"Astana",TBV:"Bahrain",IGD:"INEOS",SOQ:"Quick-Step",APT:"Alpecin",JAY:"Jayco",UXM:"Uno-X",NSN:"NSN",MOV:"Movistar",LOI:"Lotto",COF:"Cofidis",PQT:"Pinarello-Q36.5",GFC:"Groupama",TUD:"Tudor",TEN:"TotalEnergies",PIC:"Picnic",CJR:"Caja Rural"};
if(typeof module!=="undefined")module.exports={TEAMS,POOL,RES26,GT,RACES,JR,WC,NATS,SHORT};
