// Coordinates: x right, y up, z toward viewer. Ordered from standing part to free end.
const stem=[[-1,3,0],[-.85,1.8,0],[-.65,.65,-.22]];
const loop=[...stem,[.2,.15,-.22],[.95,.65,0],[.65,1.25,0],[-.05,1.35,0],[-.65,.65,.25],[-.9,-.35,0],[-.75,-1.7,0],[0,-2.35,0],[.9,-2.15,0],[1.45,-1.35,0]];
const baseSteps=[
{title:'1. Börja med repet',text:'Håll den fasta parten uppåt. Den orange änden är den del du arbetar med.',time:0,points:[[-1,3,0],[-.8,1.5,0],[-.5,0,0],[0,-1.5,0],[1,-2.4,0],[2,-2.6,0]]},
{title:'2. Gör en liten ögla',text:'Lägg den nedåtgående repdelen framför den fasta parten vid korsningen. Lämna en stor böj nedanför.',time:13,points:[...loop,[2,-.8,0],[2.5,-.4,0]]},
{title:'3. För änden genom öglan',text:'För den orange änden från baksidan upp genom den lilla öglan. Änden kommer fram mot dig.',time:26,points:[...loop,[1.25,-.6,-.65],[.55,.1,-.65],[.35,.65,0],[.3,.85,.7],[.25,1.55,.8]]},
{title:'4. Runt den fasta parten',text:'För änden bakom den fasta parten och runt den. Rotera modellen för att se passagen bakom repet.',time:32,points:[...loop,[1.25,-.6,-.65],[.55,.1,-.65],[.35,.65,0],[.3,.85,.7],[.05,1.65,.65],[-.45,1.95,.3],[-.9,1.95,-.5],[-1.45,1.65,-.45],[-1.5,1.15,.3],[-.85,1.05,.8]]},
{title:'5. Tillbaka genom öglan',text:'För änden tillbaka ner genom samma lilla ögla, från framsidan till baksidan. Änden ska hamna på insidan av den stora öglan.',time:39,points:[...loop,[1.25,-.6,-.65],[.55,.1,-.65],[.35,.65,0],[.3,.85,.7],[.05,1.65,.65],[-.45,1.95,.3],[-.9,1.95,-.5],[-1.45,1.65,-.45],[-1.5,1.15,.3],[-.85,1.05,.8],[-.15,.85,.8],[.05,.6,.05],[.05,.25,-.65],[.25,-.55,-.65]]}
];

// Keep the threaded rope order; progressively dress the nipping loop and collar.
const threaded=baseSteps[4].points;
const compact=[[-.8,3,0],[-.65,1.8,0],[-.48,.65,-.16],[-.05,.34,-.16],[.40,.63,0],[.22,.96,0],[-.18,1.02,0],[-.48,.65,.16],[-.65,-.35,0],[-.60,-1.7,0],[0,-2.35,0],[.78,-2.15,0],[1.10,-1.35,0],[.65,-.45,-.27],[.30,.16,-.30],[.12,.62,0],[.10,.83,.31],[-.05,1.36,.27],[-.40,1.55,.14],[-.72,1.49,-.25],[-.94,1.24,-.24],[-.88,1.03,.15],[-.57,.96,.32],[-.15,.84,.32],[-.08,.61,.03],[-.06,.27,-.28],[.12,-.55,-.28]];
const blend=(t)=>threaded.map((p,i)=>p.map((v,j)=>v+(compact[i][j]-v)*t));
export const steps=[...baseSteps,
{title:'6. Forma knopen',text:'Håll ihop den fria änden och den stora öglans högra sida. Minska glappet i den lilla öglan.',time:43,points:blend(.38)},
{title:'7. Dra åt',text:'Dra i den fasta parten samtidigt som du håller emot i öglan och den fria änden. Den lilla öglan nyper åt runt repdelarna.',time:47,points:blend(.82)},
{title:'8. Färdig pålstek',text:'Kontrollera att knopen är åtdragen, att den stora öglan är fast och att den fria änden ligger på insidan. Rotera modellen för att granska knopen.',time:52,points:compact}];
