let cartItems = [];

function openLogin(){ document.getElementById('login-modal').style.display='flex'; }
function closeLogin(){ document.getElementById('login-modal').style.display='none'; }

function login(){ const u=document.getElementById('username').value; const p=document.getElementById('password').value; if(u&&p){ alert("Login successful!"); closeLogin(); } else alert("Enter username and password!"); }
function register(){ const u=document.getElementById('username').value; const p=document.getElementById('password').value; if(u&&p){ alert("Registered successfully!"); closeLogin(); } else alert("Enter username and password!"); }

function showSection(id){
    document.querySelectorAll('.product-section').forEach(sec=>sec.style.display='none');
    document.getElementById(id).style.display='block';
}

function addToCart(name,price){ cartItems.push({name,price}); alert(name+" added to cart!"); updateCart(); }
function updateCart(){
    const div = document.getElementById('cart-items'); div.innerHTML='';
    cartItems.forEach((item,i)=>{ div.innerHTML+=`<p>${item.name} - ₹${item.price} <button onclick="removeItem(${i})">Remove</button></p>`; });
}
function removeItem(i){ cartItems.splice(i,1); updateCart(); }
function toggleCart(){ const cart=document.getElementById('cart'); cart.style.display = cart.style.display==='block'?'none':'block'; }

function checkout(){
    if(cartItems.length===0){ alert("Cart is empty!"); return; }
    const payment=document.querySelector('input[name="payment"]:checked').value;
    const address=document.getElementById('address').value;
    if(address===''){ alert("Enter delivery address"); return; }
    if(payment==='upi'){
        const upi=prompt("Enter your UPI ID");
        if(upi) alert(`UPI Payment successful! \nAddress: ${address}`);
        else return;
    } else if(payment==='cod'){
        alert(`Cash on Delivery selected! \nAddress: ${address}`);
    } else if(payment==='emi'){
        alert(`EMI Selected! 3 monthly installments. \nAddress: ${address}`);
    }
    cartItems=[]; updateCart();
}