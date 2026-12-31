// Add, remove or edit an artist here. The tabs, feeds, request form and dashboard all read this list.
// Photos: put files in img/work/ and add photos:[['file.webp','what the tattoo is'], ...]. Four or eight per artist looks best. face is the portrait, role is the small label.
// Fills missing portraits and tattoo photos with marked empty spots. Set to false before launch.
const PLACEHOLDERS = true;
const ARTISTS = [
  {id:'joe', tab:'Joe', name:"Joe D'Amico", role:'Owner', face:'joe.webp', color:'#ffd900', ig:'tattoosbyjoedamico', book:'https://venue.ink/@tattoosbyjoedamico',
   bio:"Black and grey portraits, animals and large pieces, plus full-color comic and movie characters.",
   photos:[['joe-claws.webp','Full-color comic hero roaring behind steel claws'],['joe-masked-grin.webp','Red masked antihero pulling up his mask to grin'],['joe-goodtimes.webp','Portrait with yellow glasses, gold chain and a name tag on the forehead'],['joe-hanging-hero.webp','Web-slinging hero hanging upside down'],['joe-eagle-patch.webp','Eagle that looks like a stitched patch'],['joe-devil-duck.webp','Cartoon duck in a devil costume'],['joe-lady.webp','Red-suited hero with a ponytail and a sword'],['joe-lovestruck.webp','Lovestruck cartoon rabbit with heart eyes']]},
  {id:'carly', tab:'Carly', name:'Carly', color:'#b4e02c', ig:'tomoe.ttt', book:'https://venue.ink/@tomoe.ttt',
   bio:"Flowers, characters and illustrated pieces, in color or black ink."},
  {id:'ben', tab:'Ben', name:'Ben D.', color:'#4cd0cf', ig:'odd_fellow_art', book:'https://venue.ink/@odd_fellow_art',
   bio:"Black and grey realism with a lot of depth: big cats, roses, sea creatures. Books always open.",
   photos:[['ben-brick-hero.webp','Black and grey toy-brick superhero with a cape']]},
  {id:'sam', tab:'Sam', name:'Sam Wallyo', face:'sam.webp', color:'#ff5c9a', ig:'wallyo.art',
   bio:"A painter who tattoos. Bold color, heavy linework and custom sleeves. He also takes painting commissions and murals.",
   photos:[['sam-honey.webp','Linework honey bear bottle with a bee and honeycomb'],['sam-pumpkin.webp','Fine line pumpkin with a daffodil'],['sam-vulture.webp','Black and grey vulture sleeve'],['sam-eagle.webp','Color eagle, flag and shark-mouth bomb']]},
  {id:'ilijah', tab:'Ilijah', name:'Ilijah', role:'Apprentice', color:'#ff8a1f', ig:'grxy_stickers',
   bio:"Also known as Grxy. Small pieces, linework and pop color.",
   photos:[['ilijah-mask.webp','Small blue ninja mask']]}
];
