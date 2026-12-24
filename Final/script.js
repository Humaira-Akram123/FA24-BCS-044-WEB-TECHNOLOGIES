  const list = document.getElementById("list");
      const status = document.getElementById("status");

      async function loadProducts() {
        try {
          const res = await fetch("/api/products");
          if (!res.ok) throw new Error(`Request failed (${res.status})`);
          const products = await res.json();

          status.hidden = true;
          products.forEach((p) => {
            const li = document.createElement("li");
            const name = document.createElement("span");
            const price = document.createElement("span");
            name.textContent = p.name;
            price.textContent = `$${p.price}`;
            li.append(name, price);
            list.appendChild(li);
          });
        } catch (err) {
          status.textContent = "Could not load products: " + err.message;
          status.classList.add("error");
        }
      }

      loadProducts();