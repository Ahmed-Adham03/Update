let allProducts = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    description:
      "High-fidelity audio with comfortable ear cups and long-lasting battery life.",
    price: 79.99,
    currency: "USD",
    category: "Electronics",
    brand: "AudioTech",
    stock: 150,
    available: true,
    features: ["Bluetooth 5.0", "Noise Cancellation", "20-hour Battery Life"],
    images: [
      "https://example.com/images/headphones_front.jpg",
      "https://example.com/images/headphones_side.jpg",
    ],
  },
  {
    id: 2,
    name: "Ergonomic Office Chair",
    description:
      "Adjustable lumbar support and breathable mesh for all-day comfort.",
    price: 249.0,
    currency: "USD",
    category: "Office Furniture",
    brand: "ComfortSeating",
    stock: 50,
    available: true,
    features: [
      "Adjustable Lumbar Support",
      "Breathable Mesh",
      "Swivel Function",
    ],
    images: [
      "https://example.com/images/chair_front.jpg",
      "https://example.com/images/chair_side.jpg",
    ],
  },
];

let http = require("http");

// localhost:3000/products method GET===>all products data
// localhost:3000/products/id method GET===>single product
// localhost:3000/addproduct method Post===>single product
let server = http.createServer(function (req, res) {
  if (req.method == "GET" && req.url == "/products") {
    res.end(JSON.stringify(allProducts));
  } else if (req.method == "GET" && req.url.startsWith("/products/")) {
    let reqId = parseInt(req.url.split("/")[2]);
    let product = allProducts.find((item) => item.id == reqId);
    if (product) {
      res.end(JSON.stringify(product));
    } else {
      res.end(`No Product founded with this id :${reqId}`);
    }
  } else if (req.method == "POST" && req.url == "/addproduct") {
    let body = "";
    req.on("data", function (chunk) {
      body += chunk;
    });
    req.on("end", function () {
      let newProduct = JSON.parse(body);
      newProduct.id = allProducts.length + 1;
      allProducts.push(newProduct);
      res.end(
        JSON.stringify({
          message: "product added Successfully",
          list: allProducts,
        })
      );
    });
  } else if (req.method == "DELETE" && req.url.startsWith("/deleteProduct/")) {
    let reqId = parseInt(req.url.split("/")[2]);
    let index = allProducts.findIndex((item) => item.id == reqId);
    if (index == -1) {
      res.end(`No Product founded with this id :${reqId}`);
    } else {
      allProducts = allProducts.filter((item) => item.id != reqId);
      res.end(
        JSON.stringify({
          message: "product deleted Successfully",
          list: allProducts,
        })
      );
    }
  } else if (req.method == "PUT" && req.url.startsWith("/updateProduct/")) {
    let reqId = parseInt(req.url.split("/")[2]);
    let index = allProducts.findIndex((item) => item.id == reqId);

    if (index === -1) {
      res.end(`No Product found with this id: ${reqId}`);
    } else {
      let body = "";
      req.on("data", function (chunk) {
        body += chunk;
      });
      req.on("end", function () {
        let updatedData = JSON.parse(body);

        // Merge old data with updated fields
        allProducts[index] = { ...allProducts[index], ...updatedData };

        res.end(
          JSON.stringify({
            message: "Product updated successfully",
            product: allProducts[index],
            list: allProducts,
          })
        );
      });
    }
  }
});

// localhost:3000
server.listen(3000, function () {
  console.log("Server Running!");
});
