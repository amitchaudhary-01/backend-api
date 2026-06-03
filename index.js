import express from "express";

const app = express();

// app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome Amit!");
});

app.get("/users", (req, res) => {
  res.send([
    {
    id: 1,
    name: "amit",
    address: "Nawalparasi",
    hobby: ["Football", "Programming", "Chess"],
  },{
    id:2,
    name:"Bire",
    address:"Nawalparasi",
    hobby:["MLBB","Chess","Work"],
  },{
    id:3,
    name:"Nire",
    address:"Nawalparasi",
    hobby:["Travel","Work"],
  },{
    id:4,
    name:"Niraj",
    address:"Nawalparasi",
    hobby:["Study","Travel","Game"],
  },
]);
});

app.get("/products", (req, res) => {
  res.send(["Products:",
    {
      id: 1,
      name: "apple",
      category: "fruits",
      description: "Fresh and crisp apples, perfect for snacking or incorporating into various recipes",
      price: 200,
      stock: 99,
      img:"https://media.istockphoto.com/id/185071735/photo/red-apple-with-droplet.webp?a=1&b=1&s=612x612&w=0&k=20&c=s8eO5QHxyrQuU-0I3FuOmLq2mrKdR9tl-OLa8nGpBEQ="
    },
    {
      id: 2,
      name: "Laptop",
      category: "Electronic",
      description:"A laptop is a portable personal computer that integrates a screen, keyboard, and battery into a compact, mobile device suitable for work, education, and entertainment.",
      price: 100000,
      stock: 20,
      img:"https://www.bing.com/images/search?view=detailV2&ccid=4YCSh%2b8k&id=A42CB651D8C1646F181BD25C89DBA8E1560A982F&thid=OIP.4YCSh-8kIRAktEijZmIuigHaHa&mediaurl=https%3a%2f%2fimg.freepik.com%2fpremium-photo%2fpicture-laptop_931878-305748.jpg&cdnurl=https%3a%2f%2fth.bing.com%2fth%2fid%2fR.e1809287ef24211024b448a366622e8a%3frik%3dL5gKVuGo24lc0g%26pid%3dImgRaw%26r%3d0&exph=626&expw=626&q=laptop+image&FORM=IRPRST&ck=AE9E792874BFE00A0288C8AA5D16432D&selectedIndex=8&itb=0"
    },
    {
      id: 3,
      name: "chair",
      category: "Furniture",
      description:"A chair is a piece of furniture designed for one person to sit on, typically featuring a seat, backrest, and legs, and available in a wide variety of materials and styles.",
      price: 2000,
      stock: 3,
      img:"https://tse1.mm.bing.net/th/id/OIP.LOard2v4ueabrHd-tNj3OAHaEK?pid=ImgDet&w=474&h=266&rs=1&o=7&rm=3"
    },
  ]);
});

app.listen(2001, () => {
  console.log("server setup is ready at.....2001");
});