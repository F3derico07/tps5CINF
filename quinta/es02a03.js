const messaggi = [
  function () { console.log("lavoro completato!"); },
  function () { console.log("Non sono capace!"); }
];

for (let i = 0; i < messaggi.length; i++) {
  messaggi[i]();
}
