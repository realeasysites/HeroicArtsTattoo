// Add, remove or edit an artist here. The tabs, feeds, request form and dashboard all read this list.
// Photos: put files in img/work/ and add photos:[['file.webp','what the tattoo is'], ...]. Three per artist looks best.
const ARTISTS = [
  {id:'joe', tab:'Joe', name:"Joe D'Amico", color:'#ffd900', ig:'tattoosbyjoedamico', book:'https://venue.ink/@tattoosbyjoedamico',
   bio:"Black and grey portraits, animals and large pieces, plus full-color comic and movie characters."},
  {id:'carly', tab:'Carly', name:'Carly', color:'#b4e02c', ig:'tomoe.ttt', book:'https://venue.ink/@tomoe.ttt',
   bio:"Flowers, characters and illustrated pieces, in color or black ink."},
  {id:'ben', tab:'Ben', name:'Ben D.', color:'#4cd0cf', ig:'odd_fellow_art', book:'https://venue.ink/@odd_fellow_art',
   bio:"Black and grey realism with a lot of depth: big cats, roses, sea creatures. Books always open."},
  {id:'sam', tab:'Sam', name:'Sam Wallyo', color:'#ff5c9a', ig:'wallyo.art',
   bio:"A painter who tattoos. Bold color, heavy linework and custom sleeves. He also takes painting commissions and murals.",
   photos:[['sam-honey.webp','Linework honey bear bottle with a bee and honeycomb'],['sam-pumpkin.webp','Fine line pumpkin with a daffodil'],['../vulture.webp','Black and grey vulture sleeve']]},
  {id:'ilijah', tab:'Ilijah', name:'Ilijah', color:'#ff8a1f', ig:'grxy_stickers',
   bio:"The shop's apprentice, also known as Grxy. Small pieces, linework and pop color."}
];
