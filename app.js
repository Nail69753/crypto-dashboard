async function loadPrices(){

// BTC price from Binance
let btc = await fetch("https://api.binance.com/api/v3/ticker/bookTicker?symbol=BTCUSDT")
.then(r=>r.json())

document.getElementById("btcBuy").innerText = btc.bidPrice
document.getElementById("btcSell").innerText = btc.askPrice



// ETH price from Binance
let eth = await fetch("https://api.binance.com/api/v3/ticker/bookTicker?symbol=ETHUSDT")
.then(r=>r.json())

document.getElementById("ethBuy").innerText = eth.bidPrice
document.getElementById("ethSell").innerText = eth.askPrice



// USDT RUB price (temporary placeholder)
// later we connect directly to Grinex API
let rub = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=tether&vs_currencies=rub")
.then(r=>r.json())

let price = rub.tether.rub

document.getElementById("rubBuy").innerText = price
document.getElementById("rubSell").innerText = price

}

loadPrices()

setInterval(loadPrices,5000)