let blockchain = [];

function hashBlock(index, data, previousHash) {
  const raw = index + data + previousHash + Date.now();
  let hash = 0;
  for (let i = 0; i < raw.length; i++) {
    hash = (hash << 5) - hash + raw.charCodeAt(i);
    hash |= 0; // 32-bit integer
  }
  return Math.abs(hash).toString(16);
}

function addBlock() {
  const data = document.getElementById('dataInput').value;
  if (!data) {
    alert("Lütfen blok verisini gir!");
    return;
  }

  const previousHash = blockchain.length === 0 ? "0" : blockchain[blockchain.length - 1].hash;
  const newBlock = {
    index: blockchain.length + 1,
    data,
    previousHash,
    hash: hashBlock(blockchain.length + 1, data, previousHash)
  };

  blockchain.push(newBlock);
  document.getElementById('dataInput').value = '';
  renderChain();
}

function renderChain() {
  const chainDiv = document.getElementById('chain');
  chainDiv.innerHTML = '';
  blockchain.forEach(block => {
    const div = document.createElement('div');
    div.classList.add('block');
    div.innerHTML = `
      <b>Blok #${block.index}</b><br>
      <b>Veri:</b> ${block.data}<br>
      <b>Önceki Hash:</b> ${block.previousHash}<br>
      <b>Hash:</b> ${block.hash}
    `;
    chainDiv.appendChild(div);
  });
}
