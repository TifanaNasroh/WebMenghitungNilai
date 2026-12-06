// let nama = "Tifana"; // string
// let usia = 20; //number
// let tinggiBadan = 156; //float
// let beratBadan; //undefine
// let pacar = 4; //null

// beratBadan = 50;

// if (pacar == null){
//     pacar="jomblo";
// } else {
//     pacar="punya pacar";
// }

// switch (pacar){
//     case 1:
//         pacar = "punya pacar";
//         break;
//     case 2:
//         pacar = "punya 2 pacar";
//         break;
//     case 3:
//         pacar = "punya banyak pacar";
//         break;
//     default:
//         pacar="jombloo";
//         break;
// }

// //alert('hallo, nama saya ${nama}, umur saya adalah ${usia}, tinggi badan saya ${tinggiBadan} cm, berat badan saya ${beratBadan} dan untuk saat ini pacar saya ${pacar}');

// console.log('hallo, nama saya ${nama}, umur saya adalah ${usia}, tinggi badan saya ${tinggiBadan} cm, berat badan saya ${beratBadan} dan untuk saat ini pacar saya ${pacar}');


// let saldoAwal = 12000000;
// let saldoTambahan = 2000000;
// let cicilan = 7000000;
// let saldoAkhir = saldoAwal + saldoTambahan - cicilan;

// console.log('uang dari gajian saya ${saldoAkhir}, saldo tambahan saya ${saldoTambahan}, tapi saya punya cicilan ${cicilan} jadi uang saya saat ini adalah ${saldoAkhir}');

// let namaMhs = ["Joko", "Budi", "Agus", "Udin"];
// namaMhs.push("Ghina", "Devi");
// namaMhs.shift();
// namaMhs.pop(); 
// console.log(namaMhs);

// for(i=0; i<=10; 1++){
//     console.log("sistem informasi");
// }


function hitungNilai(){
    //mengambil data dri input
    let nama = document.getElementById("nama").value;
    let nilai = Number(document.getElementById("nilai").value);

    let hasil="";

    //validasi input
    if (nama ===""|| document.getElementById ("nilai").value ===""){
        hasil = "Nama dan nilai wajib diisi";
    }

    //periksa rentang nilai
    else if (nilai <0 || nilai >100){
        hasil = "Nilai harus antara 0 sampai 100";
    }

    //menentukan kelulusan
    else if (nilai >=75){
        hasil = nama + " Dinyatakan Lulus";
    }else {
        hasil = nama + " Dinyatakan Tidak Lulus";
    }

    //menampilkan hasil ke halaman web\
    document.getElementById("hasil").innerHTML = hasil;
}