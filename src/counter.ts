export function fetchProducts(
  loadBtn: HTMLButtonElement,
  list: HTMLUListElement,
  status: HTMLParagraphElement,
) {
  type Product = {
    id: number;
    title: string;
    body: string;
  };

  const fetching = async (): Promise<void> => {
    try {
      loadBtn.disabled = true;
      status.textContent = "Loading...";
      list.innerHTML = "";

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const data: Product[] = await response.json();
      const products = data.slice(0, 5);

      renderProducts(products);

      status.textContent = "Loaded successfully ✅";
    } catch (error) {
      status.textContent = "Error loading data ❌";
      console.error(error);
    } finally {
      loadBtn.disabled = false;
    }
  };

  const renderProducts = (products: Product[]): void => {
    products.forEach((p) => {
      const li = document.createElement("li");

      const strong = document.createElement("strong");
      strong.textContent = p.title;

      const paragraph = document.createElement("p");
      paragraph.textContent = p.body;

      li.appendChild(strong);
      li.appendChild(paragraph);
      list.appendChild(li);
    });
  };

  loadBtn.addEventListener("click", fetching);
}
