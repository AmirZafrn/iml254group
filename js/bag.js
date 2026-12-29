var items = [];
try { items = JSON.parse(localStorage.getItem('items')) || []; } catch (e) {}

function save() {
  var total = 0;
  items.forEach(function (x) { total += x.qty; });
  try {
    localStorage.setItem('items', JSON.stringify(items));
    localStorage.setItem('bag', total);
  } catch (e) {}
  document.getElementById('count').innerHTML = total;
}

/* Product pages: Add to bag and Buy now */
Array.prototype.forEach.call(document.querySelectorAll('.buy'), function (b) {
  b.onclick = function () {
    var colour = document.querySelector('.dot.sel');
    var size = document.querySelector('.pick .pill.sel');
    var msg = document.getElementById('msg');
    if (!colour || !size) { msg.innerHTML = 'Please choose a colour and a size first.'; return; }
    var name = document.querySelector('.info h1').innerHTML;
    var price = 0;
    Array.prototype.forEach.call(document.querySelectorAll('.info h3'), function (h) {
      if (h.innerHTML.indexOf('RM') === 0) { price = parseFloat(h.innerHTML.slice(2)); }
    });
    var found = items.filter(function (x) {
      return x.name === name && x.colour === colour.title && x.size === size.innerHTML;
    })[0];
    if (found) { found.qty++; }
    else {
      items.push({ name: name, price: price, colour: colour.title, size: size.innerHTML,
        img: document.querySelector('.thumbs img').getAttribute('src'), qty: 1 });
    }
    save();
    if (b.innerHTML === 'Buy now') { window.location.href = 'bag.html'; }
    else { msg.innerHTML = 'Added to your bag. <a href="bag.html">View bag</a>'; }
  };
});

/* Bag page: list, remove and total */
function show() {
  var box = document.getElementById('bag-list');
  if (!box) { return; }
  if (!items.length) { box.innerHTML = '<p>Your bag is empty. <a href="collections.html">Browse dresses</a></p>'; return; }
  var sum = 0;
  box.innerHTML = items.map(function (x, i) {
    sum += x.price * x.qty;
    return '<div class="bag-row"><img src="' + x.img + '" alt="' + x.name + '" />' +
      '<p><strong>' + x.name + '</strong><br />' + x.colour + ', size ' + x.size + '<br />Quantity: ' + x.qty + '</p>' +
      '<p>RM' + (x.price * x.qty).toFixed(2) + '</p>' +
      '<button type="button" class="pill" data-i="' + i + '">Remove</button></div>';
  }).join('') + '<h3>Total: RM' + sum.toFixed(2) + '</h3>';
  Array.prototype.forEach.call(box.querySelectorAll('button'), function (b) {
    b.onclick = function () { items.splice(Number(b.getAttribute('data-i')), 1); save(); show(); };
  });
}

save();
show();
