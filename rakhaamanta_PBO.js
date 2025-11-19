
// Parent

class TokoPrinter {
    constructor(namaPembeli, produk) {
      this.namaPembeli = namaPembeli;
      this.produk = produk;
    }
  
    info() {
      console.log(`Pembeli: ${this.namaPembeli}`);
      console.log(`Produk: ${this.produk}`);
    }
  
    // Sistem Diskon 5 level
    hitungDiskon(total) {
      if (total >= 50000000) return 0.25; 
      if (total >= 30000000) return 0.20; 
      if (total >= 20000000) return 0.15; 
      if (total >= 10000000) return 0.10; 
      if (total >= 5000000)  return 0.05;
      return 0;
    }
  }

  // Canon
  class Canon extends TokoPrinter {
    constructor(namaPembeli, qty) {
      super(namaPembeli, "Printer Canon");
      this.qty = qty;
      this.harga = 7500000;
    }
  
    totalHarga() {
      return this.qty * this.harga;
    }
  
    infoCanon() {
      this.info();
      let total = this.totalHarga();
      let diskon = this.hitungDiskon(total);
      let potongan = total * diskon;
      let bayarFinal = total - potongan;
  
      console.log(`Qty: ${this.qty}`);
      console.log(`Harga Satuan: ${this.harga}`);
      console.log(`Total Harga: ${total}`);
      console.log(`Diskon: ${diskon * 100}%`);
      console.log(`Total Bayar: ${bayarFinal}`);
    }
  }
  
  // HP
  class HP extends TokoPrinter {
    constructor(namaPembeli, qty) {
      super(namaPembeli, "Printer HP");
      this.qty = qty;
      this.harga = 10000000; 
    }
  
    totalHarga() {
      return this.qty * this.harga;
    }
  
    infoHP() {
      this.info();
      let total = this.totalHarga();
      let diskon = this.hitungDiskon(total);
      let potongan = total * diskon;
      let bayarFinal = total - potongan;
  
      console.log(`Qty: ${this.qty}`);
      console.log(`Harga Satuan: ${this.harga}`);
      console.log(`Total Harga: ${total}`);
      console.log(`Diskon: ${diskon * 100}%`);
      console.log(`Total Bayar: ${bayarFinal}`);
    }
  }
  
  // Epson
  class Epson extends TokoPrinter {
    constructor(namaPembeli, qty) {
      super(namaPembeli, "Printer Epson");
      this.qty = qty;
      this.harga = 7000000;
    }
  
    totalHarga() {
      return this.qty * this.harga;
    }
  
    infoEpson() {
      this.info();
      let total = this.totalHarga();
      let diskon = this.hitungDiskon(total);
      let potongan = total * diskon;
      let bayarFinal = total - potongan;
  
      console.log(`Qty: ${this.qty}`);
      console.log(`Harga Satuan: ${this.harga}`);
      console.log(`Total Harga: ${total}`);
      console.log(`Diskon: ${diskon * 100}%`);
      console.log(`Total Bayar: ${bayarFinal}`);
    }
  }
  
  //Penggunaan
  let c1 = new Canon("Dina", 2);
  c1.infoCanon();
  
  console.log("\n");
  
  let h1 = new HP("Budi", 1);
  h1.infoHP();
  
  console.log("\n");
  
  let e1 = new Epson("Riko", 3);
  e1.infoEpson();
  