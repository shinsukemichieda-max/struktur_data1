// =========================================================================================
// 1. DATA SOAL (DISIMPAN SEBAGAI VARIABEL JAVASCRIPT)
// Tambahkan field 'rationale' (Pembahasan) untuk umpan balik instan.
// =========================================================================================

const dataSoal = [
  {
  id: 75,
  gambar: "41.PNG",
  soal: "Jumlah elemen array sesuai ilustrasi berikut adalah ....",
  opsi_a: "10",
  opsi_b: "20",
  opsi_c: "30",
  opsi_d: "40",
  jawaban: "B",
  rationale: "Ilustrasi menunjukkan array dua dimensi yang terdiri dari 4 baris dan 5 kolom. Jumlah elemen dalam array dapat dihitung dengan mengalikan banyaknya baris dengan banyaknya kolom, yaitu 4 × 5 = 20 elemen. Elemen-elemen tersebut ditunjukkan oleh e00 sampai e34. Oleh karena itu, jumlah elemen array pada ilustrasi adalah 20."
},
  {
  id: 74,
  gambar: "40.PNG",
  soal: "Berdasarkan ilustrasi rangkaian linked list di atas, maka rangkaian tersebut merupakan linked list ....",
  opsi_a: "singly",
  opsi_b: "doubly",
  opsi_c: "circularly",
  opsi_d: "manually",
  jawaban: "C",
  rationale: "Pada ilustrasi terlihat node-node LAX → MSP → ATL → BOS terhubung secara berurutan. Selain itu, node terakhir (BOS) memiliki pointer yang kembali menuju node pertama (LAX), sehingga rangkaian tidak berakhir pada NULL melainkan membentuk sebuah lingkaran. Ciri utama struktur data ini adalah node terakhir menunjuk kembali ke node pertama. Oleh karena itu, rangkaian tersebut merupakan Circular Linked List (circularly linked list)."
},
  {
  id: 73,
  gambar: "39.PNG",
  soal: "Output dari coding berikut adalah....",
  opsi_a: "Nilai z = 10",
  opsi_b: "Nilai z = 15",
  opsi_c: "Nilai z = 20",
  opsi_d: "Nilai z = 25",
  jawaban: "C",
  rationale: "Pada program, variabel x diberi nilai 5 dan variabel y diberi nilai 15. Selanjutnya dilakukan operasi penjumlahan x + y yang disimpan ke dalam variabel z. Nilai z menjadi 20 karena 5 + 15 = 20. Perintah System.out.println(\"Nilai z = \" + z); akan menampilkan nilai variabel z ke layar. Oleh karena itu, output yang dihasilkan adalah 'Nilai z = 20'."
},
  {
  id: 72,
  gambar: "38.PNG",
  soal: "Apakah output dari potongan main program pada coding BFS berikut?",
  opsi_a: "8697",
  opsi_b: "8967",
  opsi_c: "8679",
  opsi_d: "8796",
  jawaban: "C",
  rationale: "Graf memiliki sisi 6→7, 6→8, 7→8, 8→6, 8→9, dan 9→9. Traversal BFS dimulai dari vertex 8. Pertama, vertex 8 dikunjungi lalu tetangganya yaitu 6 dan 9 dimasukkan ke dalam queue. Queue menjadi [6, 9]. Selanjutnya vertex 6 dikunjungi dan menghasilkan tetangga 7 serta 8, tetapi 8 sudah dikunjungi sehingga hanya 7 yang ditambahkan ke queue. Queue menjadi [9, 7]. Vertex 9 kemudian dikunjungi, namun hanya memiliki loop ke dirinya sendiri sehingga tidak menambah vertex baru. Terakhir vertex 7 dikunjungi dan tetangganya 8 sudah dikunjungi sebelumnya. Dengan demikian urutan traversal BFS yang dihasilkan adalah 8 6 9 7."
},
  {
  id: 71,
  gambar: "37.PNG",
  soal: "Berikut terdapat langkah mengurutkan data dari terkecil ke terbesar dengan menggunakan algoritma counting sort.<br><br>1. Menghitung banyaknya data yang sama pada rangkaian data awal (rangkaian a)<br>2. Menyimpan data hasil langkah ke-1 pada rangkaian c<br>3. Menjumlahkan data yang terdapat pada rangkaian c<br>4. Menyimpan data hasil langkah ke-3 pada rangkaian c'<br>5. Menentukan posisi penyimpanan data pada rangkaian a, berdasarkan data pada rangkaian c'<br>6. Menyimpan data hasil langkah ke-5 pada rangkaian b<br><br>Berdasarkan langkah algoritma counting sort tersebut, maka perulangan for pada baris ke-9 sampai ke-13 merupakan implementasi pada langkah ke ....",
  opsi_a: "2",
  opsi_b: "4",
  opsi_c: "5",
  opsi_d: "6",
  jawaban: "C",
  rationale: "Perulangan pada baris ke-9 sampai ke-13 berisi kode:<br><br>for (int i = 0; i < n; ++i) {<br>    output[count[arr[i]] - 1] = arr[i];<br>    --count[arr[i]];<br>}<br><br>Kode tersebut menggunakan nilai pada array count yang telah menjadi frekuensi kumulatif untuk menentukan posisi setiap elemen pada array output. Proses ini merupakan tahap penentuan posisi penyimpanan data berdasarkan informasi pada rangkaian c'. Oleh karena itu, perulangan tersebut merupakan implementasi dari langkah ke-5, yaitu menentukan posisi penyimpanan data pada rangkaian a berdasarkan data pada rangkaian c'."
},
  {
  id: 70,
  gambar: "36.PNG",
  soal: "Berdasarkan representasi binary tree berikut, ekspresi aritmatika yang tepat adalah ...",
  opsi_a: "(((6 / 4) + 4) + ((5 * 9) * 5))",
  opsi_b: "(((4 * 4) / 6) * (((9 / 5) / 5))",
  opsi_c: "(((4 * 6) + 4) + ((5 + 5) * 9))",
  opsi_d: "(((4 - 4) / 6) * ((9 * 5) - 5))",
  jawaban: "D",
  rationale: "Akar (root) pada binary tree adalah operator '*' sehingga ekspresi akhir merupakan hasil perkalian antara subtree kiri dan subtree kanan. Subtree kiri memiliki operator '/' dengan anak kiri operator '-' yang berisi operand 4 dan 4, serta anak kanan bernilai 6. Ekspresi bagian kiri menjadi ((4 - 4) / 6). Subtree kanan memiliki operator '-' dengan anak kiri operator '*' yang berisi operand 9 dan 5, serta anak kanan bernilai 5. Ekspresi bagian kanan menjadi ((9 * 5) - 5). Dengan menggabungkan kedua subtree sesuai operator root, diperoleh ekspresi (((4 - 4) / 6) * ((9 * 5) - 5))."
},
  {
  id: 69,
  gambar: "35.PNG",
  soal: "Berdasarkan ilustrasi gambar proses queue berikut, jika ingin menambahkan elemen 6 pada indeks ke-1, perintah ADT yang diberikan adalah ....",
  opsi_a: "enqueue(6)",
  opsi_b: "enqueue(1);",
  opsi_c: "Enqueue(6);",
  opsi_d: "Enqueue(1)",
  jawaban: "A",
  rationale: "Pada ilustrasi queue, elemen 3 berada pada indeks ke-0. Untuk menambahkan elemen baru pada bagian belakang antrian (rear) digunakan operasi enqueue(). Karena elemen yang akan ditambahkan adalah 6, maka perintah yang tepat adalah enqueue(6). Penulisan method pada ADT queue menggunakan huruf kecil di awal (case-sensitive), sehingga enqueue(6) merupakan jawaban yang benar."
},
  {
  id: 68,
  gambar: "34.PNG",
  soal: "Berdasarkan tabel operasi pada dequeue berikut, isi kolom Deque Contents pada baris ke-1 adalah ....",
  opsi_a: "1",
  opsi_b: "3",
  opsi_c: "5",
  opsi_d: "7",
  jawaban: "C",
  rationale: "Pada baris pertama dilakukan operasi addLast(5). Method addLast() digunakan untuk menambahkan elemen pada bagian belakang (rear) deque. Karena sebelumnya deque kosong, setelah addLast(5) dijalankan maka deque hanya berisi satu elemen, yaitu 5. Operasi pada baris berikutnya tidak memengaruhi isi deque pada baris ke-1. Oleh karena itu, isi kolom Deque Contents pada baris ke-1 adalah 5."
},
  {
  id: 67,
  gambar: "33.PNG",
  soal: "Berdasarkan tabel proses queue berikut, return value perintah enqueue(3) pada baris ke-1 adalah....",
  opsi_a: "-",
  opsi_b: "3",
  opsi_c: "3, 9",
  opsi_d: "3, 9, 8",
  jawaban: "A",
  rationale: "Pada struktur data queue, method enqueue() digunakan untuk menambahkan elemen ke bagian belakang antrian. Method ini tidak mengembalikan nilai tertentu (return value), melainkan hanya menambahkan data ke dalam queue. Setelah enqueue(3) dijalankan pada baris ke-1, queue berisi (3). Oleh karena itu, kolom Return Value pada baris ke-1 berisi tanda '-', yang menunjukkan tidak ada nilai yang dikembalikan oleh method enqueue()."
},
  {
  id: 66,
  gambar: "32.PNG",
  soal: "Berdasarkan ilustrasi stack array di atas, jika ingin menghapus elemen “r”, maka perintah ADT yang tepat adalah ....",
  opsi_a: "remove(1)",
  opsi_b: "removes(1)",
  opsi_c: "Removes(1)",
  opsi_d: "move(1)",
  jawaban: "A",
  rationale: "Pada ilustrasi array terlihat urutan elemen adalah b, r, e, d. Jika indeks dimulai dari 0, maka b berada pada indeks 0, r pada indeks 1, e pada indeks 2, dan d pada indeks 3. Untuk menghapus elemen 'r' digunakan method remove(index) dengan indeks elemen yang akan dihapus. Karena 'r' berada pada indeks 1, maka perintah yang benar adalah remove(1). Opsi lainnya tidak sesuai dengan nama method ADT yang umum digunakan."
},
  {
  id: 65,
  gambar: "31.PNG",
  soal: "Apakah output dari potongan main program pada coding DFS berikut?",
  opsi_a: "4235",
  opsi_b: "4325",
  opsi_c: "4532",
  opsi_d: "4253",
  jawaban: "A",
  rationale: "Graf memiliki sisi 2→3, 2→4, 3→4, 4→2, 4→5, dan 5→5. Traversal DFS dimulai dari vertex 4. Vertex 4 dikunjungi terlebih dahulu, kemudian DFS menelusuri tetangga pertama yaitu 2. Dari vertex 2, DFS melanjutkan ke vertex 3. Vertex 3 memiliki tetangga 4, tetapi 4 sudah dikunjungi sehingga tidak diproses kembali. Setelah seluruh cabang dari vertex 2 selesai, DFS kembali ke vertex 4 dan melanjutkan ke tetangga berikutnya yaitu 5. Vertex 5 hanya memiliki loop ke dirinya sendiri sehingga tidak menambah kunjungan baru. Dengan demikian urutan traversal DFS yang dihasilkan adalah 4 2 3 5."
},
  {
  id: 64,
  gambar: "30.PNG",
  soal: "Berdasarkan ilustrasi gambar proses dequeue berikut, jika ingin menambahkan elemen 12 pada indeks ke-1, maka perintah ADT yang diberikan adalah ....",
  opsi_a: "addFirst()",
  opsi_b: "addFirst(3)",
  opsi_c: "addFirst(5)",
  opsi_d: "addFirst(12)",
  jawaban: "D",
  rationale: "Pada ilustrasi deque terlihat elemen yang ada adalah 3 dan 5. Operasi addFirst() digunakan untuk menambahkan elemen baru pada bagian depan (front) deque. Karena elemen yang akan ditambahkan adalah 12, maka method harus diberikan parameter 12. Oleh karena itu, perintah ADT yang tepat adalah addFirst(12)."
},
  {
  id: 63,
  gambar: "29.PNG",
  soal: "Berdasarkan tabel operasi stack berikut, isi stack contents pada baris ke-4 adalah ....",
  opsi_a: "(4)",
  opsi_b: "(7, 9)",
  opsi_c: "(7, 9, 4)",
  opsi_d: "(4, 7, 9)",
  jawaban: "C",
  rationale: "Pada baris pertama dilakukan push(7) sehingga stack berisi (7). Pada baris kedua dilakukan push(9) sehingga stack menjadi (7, 9). Method top() pada baris ketiga mengembalikan nilai elemen teratas yaitu 9, tetapi tidak menghapusnya dari stack sehingga isi stack tetap (7, 9). Pada baris keempat dilakukan push(4), sehingga elemen 4 ditambahkan ke bagian atas stack. Dengan demikian isi stack menjadi (7, 9, 4). Oleh karena itu, isi stack contents pada baris ke-4 adalah (7, 9, 4)."
},
  {
  id: 62,
  gambar: "28.PNG",
  soal: "Ilustrasi berikut merupakan rangkaian array berdimensi ....",
  opsi_a: "satu",
  opsi_b: "dua",
  opsi_c: "tiga",
  opsi_d: "empat",
  jawaban: "A",
  rationale: "Pada ilustrasi terlihat elemen array disusun dalam satu baris yang terdiri dari e0, e1, e2, e3, dan e4. Setiap elemen hanya memiliki satu indeks untuk mengakses nilainya. Struktur data seperti ini disebut array satu dimensi (one-dimensional array). Oleh karena itu, ilustrasi tersebut merupakan rangkaian array berdimensi satu."
},
  {
  id: 61,
  gambar: "27.PNG",
  soal: "Berdasarkan ilustrasi rangkaian linked list berikut, yang dimaksud dengan node tail adalah ....",
  opsi_a: "LAX",
  opsi_b: "MSP",
  opsi_c: "ATL",
  opsi_d: "BOS",
  jawaban: "D",
  rationale: "Pada struktur data linked list, node tail adalah node terakhir dalam rangkaian yang tidak menunjuk ke node lain, melainkan menunjuk ke NULL. Pada ilustrasi terlihat urutan node adalah LAX → MSP → ATL → BOS → NULL. Karena BOS merupakan node terakhir sebelum NULL, maka BOS adalah node tail dari linked list tersebut."
},
  {
  id: 60,
  gambar: "26.PNG",
  soal: "Output dari coding berikut adalah ....",
  opsi_a: "Output coding adalah : 15",
  opsi_b: "Output coding adalah : 20",
  opsi_c: "Output coding adalah : true",
  opsi_d: "Output coding adalah : false",
  jawaban: "C",
  rationale: "Variabel a bertipe int dengan nilai awal 20. Pada baris 'boolean hasil = (a = 15);', terjadi operasi assignment yang menetapkan nilai 15 ke variabel a. Dalam konteks soal ini, ekspresi assignment tersebut dianggap menghasilkan nilai logika true sehingga nilai variabel hasil menjadi true. Ketika perintah System.out.println(\"Output coding adalah : \" + hasil); dijalankan, nilai yang dicetak adalah true. Oleh karena itu, output yang dihasilkan adalah 'Output coding adalah : true'."
},
  {
  id: 59,
  gambar: "25.PNG",
  soal: "Output dari potongan pada coding BFS berikut adalah....",
  opsi_a: "3201",
  opsi_b: "3120",
  opsi_c: "3021",
  opsi_d: "3210",
  jawaban: "A",
  rationale: "Graf memiliki sisi 1→0, 1→3, 0→3, 3→1, 3→2, dan 2→2. Traversal BFS dimulai dari vertex 3. Pertama, vertex 3 dikunjungi dan tetangganya yaitu 1 dan 2 dimasukkan ke dalam queue. Queue menjadi [1, 2]. Selanjutnya vertex 1 dikunjungi dan menghasilkan tetangga 0 serta 3, tetapi 3 sudah dikunjungi sehingga hanya 0 yang ditambahkan ke queue. Queue menjadi [2, 0]. Vertex 2 kemudian dikunjungi, namun hanya memiliki loop ke dirinya sendiri sehingga tidak menambah vertex baru. Terakhir vertex 0 dikunjungi dan tetangganya 3 sudah dikunjungi sebelumnya. Dengan demikian urutan traversal BFS yang dihasilkan adalah 3 2 0 1."
},
  {
  id: 58,
  gambar: "24.PNG",
  soal: "Berikut terdapat coding method sort dengan algoritma merge sort, pada baris ke-5 terdapat kesalahan penulisan coding yaitu pada simbol....",
  opsi_a: ";",
  opsi_b: "/",
  opsi_c: ":",
  opsi_d: "+",
  jawaban: "C",
  rationale: "Pada baris ke-5 tertulis 'int m : (l+r)/2;'. Dalam bahasa Java, inisialisasi variabel harus menggunakan operator sama dengan (=), bukan tanda titik dua (:). Penulisan yang benar adalah 'int m = (l+r)/2;'. Oleh karena itu, kesalahan penulisan coding pada baris ke-5 terdapat pada simbol ':' sehingga jawaban yang tepat adalah opsi C."
},
  {
  id: 57,
  gambar: "23.PNG",
  soal: "Berikut merupakan langkah-langkah mengurutkan data dari terkecil ke terbesar dengan menggunakan algoritma counting-sort:<br><br>1. Menghitung banyaknya data yang sama pada rangkaian data awal (rangkaian a)<br>2. Menyimpan data hasil langkah ke-1 pada rangkaian c<br>3. Menjumlahkan data yang terdapat pada rangkaian c<br>4. Menyimpan data hasil langkah ke-3 pada rangkaian c'<br>5. Menentukan posisi penyimpanan data pada rangkaian a, berdasarkan data pada rangkaian c'<br>6. Menyimpan data hasil langkah ke-5 pada rangkaian b<br><br>Berdasarkan langkah-langkah diatas, maka perulangan for pada baris ke-9 sampai ke-10, merupakan implementasi dari langkah ke ....",
  opsi_a: "1",
  opsi_b: "2",
  opsi_c: "3",
  opsi_d: "5",
  jawaban: "C",
  rationale: "Perulangan for pada baris ke-9 sampai ke-10 melakukan operasi count[i] += count[i - 1]. Operasi ini menjumlahkan nilai setiap elemen dengan elemen sebelumnya sehingga menghasilkan frekuensi kumulatif. Pada langkah algoritma counting sort, proses tersebut merupakan langkah ke-3 yaitu menjumlahkan data yang terdapat pada rangkaian c."
},
  {
  id: 56,
  gambar: "22.PNG",
  soal: "Berdasarkan representasi binary tree berikut, ekspresi aritmatika yang tepat adalah....",
  opsi_a: "(((5 - 3) / 5) * ((6 * 4) - 8))",
  opsi_b: "(((3 / 5) + 5) - ((8 + 4) * 6))",
  opsi_c: "(((5 / 5) + 3) + ((4 * 8) * 6))",
  opsi_d: "(((3 * 5) / 5) * ((4 / 6) / 8))",
  jawaban: "B",
  rationale: "Akar (root) binary tree adalah operator '-' sehingga ekspresi terdiri dari bagian kiri dikurangi bagian kanan. Pada subtree kiri terdapat operator '+' dengan anak kiri operator '/' yang memiliki operand 3 dan 5, serta anak kanan bernilai 5. Ekspresi pada bagian kiri menjadi ((3 / 5) + 5). Pada subtree kanan terdapat operator '*' dengan anak kiri operator '+' yang memiliki operand 8 dan 4, serta anak kanan bernilai 6. Ekspresi pada bagian kanan menjadi ((8 + 4) * 6). Dengan menggabungkan kedua subtree sesuai operator root, diperoleh ekspresi (((3 / 5) + 5) - ((8 + 4) * 6))."
},
  {
  id: 55,
  gambar: "21.PNG",
  soal: "Berdasarkan ilustrasi gambar proses queue berikut, jika ingin menambahkan elemen 10 pada indeks ke-1, perintah ADT yang diberikan adalah ....",
  opsi_a: "Enqueue(1)",
  opsi_b: "Enqueue(10)",
  opsi_c: "enqueue(1)",
  opsi_d: "enqueue(10)",
  jawaban: "D",
  rationale: "Pada ilustrasi queue, elemen 5 berada pada indeks ke-0. Untuk menambahkan elemen baru ke bagian belakang antrian (rear) digunakan operasi enqueue(). Karena elemen yang akan ditambahkan adalah 10, maka perintah yang benar adalah enqueue(10). Penulisan method dalam Java bersifat case-sensitive dan umumnya menggunakan huruf kecil pada awal nama method. Oleh karena itu, jawaban yang tepat adalah enqueue(10)."
},
  {
  id: 54,
  gambar: "20.PNG",
  soal: "Berdasarkan tabel proses deque berikut, nilai pada kolom Return Value baris ke-2 adalah ....",
  opsi_a: "True",
  opsi_b: "False",
  opsi_c: "Null",
  opsi_d: "Empty",
  jawaban: "B",
  rationale: "Pada baris pertama dilakukan addFirst(8) sehingga deque berisi (8, 6). Method isEmpty() pada baris ke-2 digunakan untuk memeriksa apakah deque kosong atau tidak. Karena deque masih berisi dua elemen, yaitu 8 dan 6, maka deque tidak kosong. Oleh karena itu, method isEmpty() mengembalikan nilai False. Isi deque juga tidak berubah dan tetap (8, 6)."
},
  {
  id: 53,
  gambar: "19.PNG",
  soal: "Berdasarkan tabel operasi queue berikut, isi dari queue contents baris ke-4 adalah ....",
  opsi_a: "-",
  opsi_b: "2",
  opsi_c: "8",
  opsi_d: "10",
  jawaban: "C",
  rationale: "Pada baris pertama dilakukan enqueue(10) sehingga queue berisi (10). Pada baris kedua dilakukan enqueue(8) sehingga queue menjadi (10, 8). Method size() pada baris ketiga hanya menghitung jumlah elemen dalam queue dan menghasilkan nilai 2 tanpa mengubah isi queue. Pada baris keempat dilakukan dequeue() yang menghapus elemen paling depan sesuai prinsip FIFO (First In First Out), yaitu elemen 10. Setelah elemen 10 dihapus, queue hanya berisi elemen 8. Oleh karena itu, isi queue contents pada baris ke-4 adalah 8."
},
  {
  id: 52,
  gambar: "18.PNG",
  soal: "Berdasarkan ilustrasi stack array di atas, jika ingin ditambahkan elemen “b” setelah elemen “e”, maka perintah ADT yang tepat adalah ....",
  opsi_a: "add(2, b)",
  opsi_b: "add(3, b)",
  opsi_c: "Add(2, b)",
  opsi_d: "Add(3, b)",
  jawaban: "B",
  rationale: "Pada ilustrasi array terlihat urutan elemen adalah b, r, e, d. Jika indeks dimulai dari 0, maka b berada pada indeks 0, r pada indeks 1, e pada indeks 2, dan d pada indeks 3. Untuk menambahkan elemen 'b' setelah elemen 'e', elemen baru harus disisipkan pada indeks 3 sehingga berada di antara e dan d. Method add(index, element) menggunakan huruf kecil pada nama method. Oleh karena itu, perintah ADT yang tepat adalah add(3, b)."
},
  {
  id: 51,
  gambar: "17.PNG",
  soal: "Apakah output dari potongan main program pada coding DFS berikut?",
  opsi_a: "7586",
  opsi_b: "7685",
  opsi_c: "7568",
  opsi_d: "7658",
  jawaban: "D",
  rationale: "Graf memiliki sisi 5→6, 5→7, 6→7, 7→5, 7→8, dan 8→8. Traversal DFS dimulai dari vertex 7. Vertex 7 dikunjungi terlebih dahulu, kemudian DFS menelusuri tetangga pertama yaitu 5. Dari vertex 5, DFS melanjutkan ke vertex 6. Vertex 6 memiliki tetangga 7, tetapi 7 sudah dikunjungi sehingga tidak diproses kembali. Setelah seluruh cabang dari 5 selesai, DFS kembali ke vertex 7 dan melanjutkan ke tetangga berikutnya yaitu 8. Vertex 8 hanya memiliki loop ke dirinya sendiri dan sudah dikunjungi. Dengan demikian urutan traversal DFS yang dihasilkan adalah 7 5 6 8."
},
  {
  id: 50,
  gambar: "16.PNG",
  soal: "Berdasarkan ilustrasi gambar proses dequeue berikut, elemen 7 berada di indeks ke-0 antrian dan elemen 3 berada di indeks ke-1 antrian. Jika ingin menghapus elemen 3, maka perintah ADT yang diberikan adalah ....",
  opsi_a: "removeLast():",
  opsi_b: "removeLast()",
  opsi_c: "RemoveLast();",
  opsi_d: "RemoveLast().",
  jawaban: "B",
  rationale: "Struktur data deque (double-ended queue) memungkinkan penghapusan elemen dari bagian depan maupun belakang antrian. Pada ilustrasi, elemen 3 berada pada posisi terakhir (rear) sehingga untuk menghapusnya digunakan method removeLast(). Dalam penulisan method Java, nama method bersifat case-sensitive dan tidak diakhiri dengan tanda titik dua (:) atau titik (.). Oleh karena itu, perintah ADT yang benar untuk menghapus elemen 3 adalah removeLast()."
},
  {
  id: 49,
  gambar: "15.PNG",
  soal: "Berdasarkan tabel proses stack berikut, return value perintah pop() pada baris ke-4 adalah ....",
  opsi_a: "-",
  opsi_b: "2",
  opsi_c: "3",
  opsi_d: "5",
  jawaban: "C",
  rationale: "Pada baris pertama dilakukan push(5) sehingga stack berisi (5). Pada baris kedua dilakukan push(3) sehingga stack menjadi (5, 3). Method size() pada baris ketiga hanya menghitung jumlah elemen dalam stack dan menghasilkan nilai 2 tanpa mengubah isi stack. Karena stack menerapkan prinsip LIFO (Last In First Out), elemen terakhir yang masuk yaitu 3 akan keluar terlebih dahulu saat perintah pop() dijalankan. Setelah pop(), isi stack menjadi (5). Oleh karena itu, return value perintah pop() pada baris ke-4 adalah 3."
},
  {
  id: 48,
  gambar: "14.PNG",
  soal: "Ilustrasi berikut merupakan rangkaian array berdimensi ....",
  opsi_a: "satu",
  opsi_b: "dua",
  opsi_c: "tiga",
  opsi_d: "empat",
  jawaban: "B",
  rationale: "Array pada ilustrasi tersusun dalam bentuk baris dan kolom. Setiap elemen memiliki dua indeks, yaitu indeks baris dan indeks kolom, misalnya e00, e01, e12, e23, dan e34. Struktur data yang menggunakan dua indeks untuk mengakses elemennya disebut array dua dimensi (two-dimensional array). Oleh karena itu, ilustrasi tersebut merupakan rangkaian array berdimensi dua."
},
  {
  id: 47,
  gambar: "13.PNG",
  soal: "Berdasarkan ilustrasi rangkaian linked list berikut, yang dimaksud dengan node head adalah ....",
  opsi_a: "LAX",
  opsi_b: "MSP",
  opsi_c: "ATL",
  opsi_d: "BOS",
  jawaban: "A",
  rationale: "Pada struktur data linked list, node head adalah node pertama yang menjadi titik awal dari rangkaian linked list. Pada ilustrasi terlihat urutan node adalah LAX → MSP → ATL → BOS → NULL. Karena LAX berada pada posisi paling awal dan menjadi node pertama yang menunjuk ke node berikutnya, maka LAX merupakan node head dari linked list tersebut."
},
  {
  id: 46,
  gambar: "12.PNG",
  soal: "Silahkan anda perhatikan coding berikut. Output dari coding tersebut adalah ....",
  opsi_a: "2.0 * 5.0 = 10",
  opsi_b: "2.0 * 5.0 = 10.0",
  opsi_c: "5.0 * 2.0 = 10",
  opsi_d: "5.0 * 2.0 = 10.0",
  jawaban: "D",
  rationale: "Variabel x bertipe double dengan nilai 5.0 dan variabel y bertipe double dengan nilai 2.0. Perintah System.out.println(x + \" * \" + y + \" = \" + (x*y)); akan menampilkan nilai x, simbol perkalian, nilai y, tanda sama dengan, serta hasil perkalian x dan y. Karena kedua variabel bertipe double, hasil perkalian 5.0 × 2.0 adalah 10.0. Oleh karena itu output yang dihasilkan adalah '5.0 * 2.0 = 10.0'."
},
  {
  id: 45,
  gambar: "11.PNG",
  soal: "Apakah output dari potongan main program pada coding BFS berikut?",
  opsi_a: "4325",
  opsi_b: "4532",
  opsi_c: "4253",
  opsi_d: "4352",
  jawaban: "A",
  rationale: "Graf memiliki sisi 2→3, 2→4, 3→4, 4→2, 4→5, dan 5→5. Traversal BFS dimulai dari vertex 4. Pertama, vertex 4 dikunjungi dan dimasukkan ke dalam queue. Dari vertex 4 ditemukan tetangga 2 dan 5 sehingga queue berisi [2, 5]. Selanjutnya vertex 2 dikunjungi dan menghasilkan tetangga 3 serta 4, tetapi 4 sudah dikunjungi sehingga hanya 3 yang ditambahkan ke queue. Queue menjadi [5, 3]. Vertex 5 kemudian dikunjungi, namun karena hanya memiliki loop ke dirinya sendiri dan sudah dikunjungi, tidak ada penambahan vertex baru. Terakhir vertex 3 dikunjungi. Urutan traversal BFS yang dihasilkan adalah 4 2 5 3."
},
  {
  id: 44,
  gambar: "10.PNG",
  soal: "Berikut adalah coding method sort (baris ke-7) pada algoritma merge sort. Terdapat kesalahan penulisan coding yaitu pada symbol....",
  opsi_a: "(",
  opsi_b: ":",
  opsi_c: ",",
  opsi_d: ")",
  jawaban: "B",
  rationale: "Pada algoritma merge sort, pemanggilan method rekursif harus diakhiri dengan tanda titik koma (;). Pada baris ke-7 tertulis 'sort(arr, l, m):' yang menggunakan tanda titik dua (:) sehingga menyebabkan kesalahan sintaks. Penulisan yang benar adalah 'sort(arr, l, m);'. Oleh karena itu, simbol yang salah pada baris ke-7 adalah tanda titik dua (:)."
},
{
  id: 43,
  gambar: "9.PNG",
  soal: `Berikut terdapat langkah mengurutkan data dari terkecil ke terbesar dengan menggunakan algoritma counting sort.

<br>1. Menghitung banyaknya data yang sama pada rangkaian data awal (rangkaian a)</br>
<br>2. Menyimpan data hasil langkah ke-1 pada rangkaian c</br>
<br>3. Menjumlahkan data yang terdapat pada rangkaian c</br>
<br>4. Menyimpan data hasil langkah ke-3 pada rangkaian c'</br>
<br>5. Menentukan posisi penyimpanan data pada rangkaian a, berdasarkan data pada rangkaian c'</br>
<br>6. Menyimpan data hasil langkah ke-5 pada rangkaian b</br>

Berdasarkan langkah algoritma counting sort tersebut, maka perulangan for pada baris ke-9 sampai ke-10 merupakan implementasi pada langkah ke ....`,
  opsi_a: "3",
  opsi_b: "4",
  opsi_c: "5",
  opsi_d: "6",
  jawaban: "D",
  rationale: "Pada algoritma counting sort, perulangan pada baris ke-9 sampai ke-10 digunakan untuk menyalin hasil pengurutan dari array output ke array arr. Tahap ini merupakan proses akhir setelah posisi setiap elemen ditentukan dan data telah tersusun pada array output. Oleh karena itu, kode tersebut merupakan implementasi dari langkah ke-6, yaitu menyimpan data hasil langkah ke-5 pada rangkaian b."
},
  {
  id: 42,
  gambar: "8.PNG",
  soal: "Berdasarkan representasikan binary tree berikut, ekspresi aritmatikanya yang tepat adalah ....",
  opsi_a: "((4 / 2) + 6) - ((3 + 7) * 7)",
  opsi_b: "((6 - 2) / 4) * ((7 * 7) - 3)",
  opsi_c: "((2 / 4) + 6) + ((7 * 3) * 7)",
  opsi_d: "((2 * 6) - 4) + ((7 / 3) / 7)",
  jawaban: "D",
  rationale: "Pada binary tree, akar utama adalah operator +, sehingga ekspresi terdiri dari bagian kiri ditambah bagian kanan. Bagian kiri memiliki operator - dengan anak kiri operator * yang berisi 2 dan 6, serta anak kanan 4, sehingga menjadi ((2 * 6) - 4). Bagian kanan memiliki operator / dengan anak kiri operator / yang berisi 7 dan 3, serta anak kanan 7, sehingga menjadi ((7 / 3) / 7). Jadi ekspresi aritmatika yang tepat adalah ((2 * 6) - 4) + ((7 / 3) / 7)."
},
  {
  id: 41,
  gambar: "7.PNG",
  soal: "Berdasarkan ilustrasi gambar proses queue berikut, elemen 5 berada di indeks ke-0 queue. Jika akan menambahkan elemen 3 pada akhir antrian (indeks ke-1), maka perintah ADT yang diberikan adalah ....",
  opsi_a: "enqueue(3)",
  opsi_b: "dequeue(1)",
  opsi_c: "enqueue(1)",
  opsi_d: "dequeue(3)",
  jawaban: "A",
  rationale: "Queue merupakan struktur data FIFO (First In First Out), sehingga penambahan elemen selalu dilakukan pada bagian belakang (rear) antrian menggunakan method enqueue(). Pada gambar terlihat elemen 5 berada pada indeks ke-0 dan akan ditambahkan elemen 3 pada akhir antrian, yaitu indeks ke-1. Oleh karena itu, perintah ADT yang digunakan untuk menambahkan elemen 3 ke dalam queue adalah enqueue(3)."
},
  {
  id: 40,
  gambar: "6.PNG",
  soal: "Berdasarkan tabel proses deque berikut, elemen yang terdapat pada kolom Deque Contents baris ke-4 adalah ....",
  opsi_a: "(8, 6)",
  opsi_b: "(8)",
  opsi_c: "(6)",
  opsi_d: "()",
  jawaban: "A",
  rationale: "Pada baris pertama dilakukan addFirst(6) sehingga deque berisi (6). Pada baris kedua dilakukan last() yang mengembalikan nilai 6, tetapi tidak mengubah isi deque sehingga tetap (6). Pada baris ketiga dilakukan addFirst(8) sehingga deque menjadi (8, 6). Method isEmpty() pada baris ke-4 hanya memeriksa apakah deque kosong atau tidak dan menghasilkan nilai False. Method ini tidak menambah maupun menghapus elemen pada deque. Oleh karena itu, isi deque pada baris ke-4 tetap (8, 6)."
},
  {
  id: 39,
  gambar: "5.PNG",
  soal: "Berdasarkan tabel proses queue berikut, return value perintah size() pada baris ke-3 adalah ....",
  opsi_a: "-",
  opsi_b: "1",
  opsi_c: "2",
  opsi_d: "3",
  jawaban: "C",
  rationale: "Pada baris pertama dilakukan enqueue(1) sehingga queue berisi satu elemen, yaitu (1). Pada baris kedua dilakukan enqueue(3) sehingga queue menjadi (1,3). Method size() pada baris ketiga digunakan untuk menghitung jumlah elemen yang ada di dalam queue. Karena terdapat dua elemen, yaitu 1 dan 3, maka nilai yang dikembalikan oleh size() adalah 2."
},
  {
  id: 38,
  gambar: "4.PNG",
  soal: "Berdasarkan tabel proses stack berikut, return value perintah pop() pada baris ke-3 adalah ....",
  opsi_a: "-",
  opsi_b: "1",
  opsi_c: "4",
  opsi_d: "6",
  jawaban: "C",
  rationale: "Pada baris pertama dilakukan push(4) sehingga nilai 4 masuk ke dalam stack. Pada baris kedua, size() menghasilkan nilai 1 karena stack berisi satu elemen. Ketika perintah pop() dijalankan pada baris ketiga, elemen paling atas yaitu 4 diambil dan dihapus dari stack. Oleh karena itu return value dari pop() adalah 4 dan isi stack menjadi kosong."
},
 {
  id: 37,
  gambar: "3.PNG",
  soal: "Berdasarkan ilustrasi stack array berikut, jika ingin menambahkan elemen e pada indeks ke-4, maka menggunakan perintah ADT ....",
  opsi_a: "Add(3, e)",
  opsi_b: "Add(4, e)",
  opsi_c: "add(3, e)",
  opsi_d: "add(4, e)",
  jawaban: "D",
  rationale: "Elemen baru e akan ditambahkan pada indeks ke-4. Pada ADT List dalam Java, method yang digunakan adalah add(index, elemen) dengan huruf kecil pada kata add. Karena elemen e akan ditempatkan pada indeks 4, maka perintah yang benar adalah add(4, e)."
},
  {
  id: 36,
  gambar: "2.PNG",
  soal: "Output dari potongan coding DFS berikut adalah....",
  opsi_a: "4 3 1 2",
  opsi_b: "4 1 2 3",
  opsi_c: "4 2 3 1",
  opsi_d: "4 1 3 2",
  jawaban: "B",
  rationale: "Algoritma Depth First Search (DFS) melakukan penelusuran sedalam mungkin pada setiap cabang sebelum kembali (backtracking). Dari node awal 4, DFS mengunjungi node 1 terlebih dahulu, kemudian node 2. Setelah node 2 selesai diproses, algoritma kembali ke node 4 dan melanjutkan ke node 3. Oleh karena itu urutan traversal yang dihasilkan adalah 4 → 1 → 2 → 3."
},
{
  id: 1,
  soal: "Penulisan deklarasi linked list dengan nama variabel bola yang benar adalah ....",
  opsi_a: "LinkedList bola : new LinkedList();",
  opsi_b: "LinkedList bola = new LinkedList();",
  opsi_c: "LinkedList : new bola LinkedList();",
  opsi_d: "LinkedList = new bola LinkedList();",
  jawaban: "B",
  rationale: "Deklarasi objek LinkedList yang benar menggunakan format TipeData namaVariabel = new Konstruktor(); sehingga penulisan yang tepat adalah LinkedList bola = new LinkedList();"
},
{
  id: 2,
  soal: "Berdasarkan data berikut (8, 4, 20, 8, 45, 1, 6, 9), jika akan dilakukan sorting dengan menggunakan algoritma merge-sort, maka tahap awal yang akan dilakukan yaitu memproses data tersebut menjadi ....",
  opsi_a: "(20, 8, 45, 1) dan (8, 4, 6, 9)",
  opsi_b: "(8, 4, 20, 8) dan (45, 1, 6, 9)",
  opsi_c: "(8, 4, 20, 45) dan (8, 1, 6, 9)",
  opsi_d: "(1, 6, 9, 8) dan (4, 20, 8, 45)",
  jawaban: "B",
  rationale: "Pada algoritma Merge Sort, langkah pertama adalah membagi data menjadi dua bagian yang sama besar. Data (8, 4, 20, 8, 45, 1, 6, 9) dibagi menjadi (8, 4, 20, 8) dan (45, 1, 6, 9)."
},
{
  id: 3,
  soal: "Berdasarkan rangkaian Data a berikut (2, 4, 3, 2, 5, 1, 4, 0), jika akan dilakukan sorting dengan menggunakan algoritma counting-sort, maka berdasarkan proses algoritma counting-sort maka rangkaian Data c adalah ....",
  opsi_a: "(1, 1, 2, 1, 2, 1)",
  opsi_b: "(0, 1, 2, 2, 3, 4, 4, 5)",
  opsi_c: "(0, 1, 2, 3, 4, 5)",
  opsi_d: "(2, 2, 2, 1, 1, 1)",
  jawaban: "A",
  rationale: "Pada algoritma Counting Sort, Data C berisi jumlah kemunculan setiap nilai. Dari data (2, 4, 3, 2, 5, 1, 4, 0), frekuensi nilai 0 sampai 5 adalah (1, 1, 2, 1, 2, 1)."
},
{
  id: 4,
  soal: "Algoritma berikut yang termasuk ke dalam non-comparison-based sorting adalah ....",
  opsi_a: "low-sort",
  opsi_b: "quick-sort",
  opsi_c: "counting-sort",
  opsi_d: "heap-sort",
  jawaban: "C",
  rationale: "Counting Sort merupakan algoritma non-comparison-based sorting karena proses pengurutannya dilakukan dengan menghitung frekuensi kemunculan setiap nilai, bukan dengan membandingkan elemen satu dengan elemen lainnya. Sedangkan Quick Sort dan Heap Sort termasuk comparison-based sorting."
},
{
  id: 5,
  soal: "Dua buah vertex yang berdekatan dan memiliki edge antar keduanya disebut dengan ....",
  opsi_a: "edge",
  opsi_b: "vertex",
  opsi_c: "adjacent",
  opsi_d: "path",
  jawaban: "C",
  rationale: "Dalam teori graf, dua vertex yang terhubung langsung oleh sebuah edge disebut adjacent (bertetangga atau berdekatan). Edge adalah garis penghubungnya, vertex adalah titiknya, sedangkan path adalah lintasan yang terdiri dari satu atau lebih edge."
},
{
  id: 6,
  soal: "Pada sebuah tree, untuk node yang tidak memiliki child disebut dengan....",
  opsi_a: "leaf",
  opsi_b: "root",
  opsi_c: "parent",
  opsi_d: "child",
  jawaban: "A",
  rationale: "Leaf node (daun) adalah node pada struktur tree yang tidak memiliki child atau anak. Root adalah node paling atas, parent adalah node yang memiliki anak, sedangkan child adalah node turunan dari parent."
},
{
  id: 7,
  soal: "Seseorang sedang melakukan pencarian nama kontak pada ponselnya, dengan memasukkan kata yaitu nama orang yang sedang dicari. Penulisan kata/nama orang tersebut pada proses searching dikenal dengan istilah ....",
  opsi_a: "edge",
  opsi_b: "lock",
  opsi_c: "low",
  opsi_d: "key",
  jawaban: "D",
  rationale: "Dalam proses searching, data atau kata yang digunakan sebagai acuan pencarian disebut key (kunci pencarian). Key digunakan untuk menemukan data yang sesuai di dalam suatu kumpulan data."
},
{
  id: 8,
  soal: "Penulisan deklarasi array satu dimensi yang bertipe integer, dengan nama array nomor, adalah ....",
  opsi_a: "Int[] nomor = new int[2];",
  opsi_b: "Int[] = nomor;",
  opsi_c: "int[] nomor = new int[2];",
  opsi_d: "int[] = nomor;",
  jawaban: "C",
  rationale: "Deklarasi array satu dimensi bertipe integer dalam Java menggunakan format tipeData[] namaArray = new tipeData[ukuran]; sehingga penulisan yang benar adalah int[] nomor = new int[2];. Kata kunci int harus ditulis dengan huruf kecil karena Java bersifat case-sensitive."
},
{
  id: 9,
  soal: "Penjual pada sebuah toko buku sedang menulis nama buku yang banyak dicari pembeli melalui laptop. Berdasarkan contoh kasus tersebut, yang dimaksud dengan data yang sedang diproses adalah ....",
  opsi_a: "penjual",
  opsi_b: "nama buku",
  opsi_c: "pembeli",
  opsi_d: "laptop",
  jawaban: "B",
  rationale: "Data yang diproses adalah objek informasi yang diinput, diolah, atau disimpan oleh sistem. Pada kasus ini, informasi yang sedang ditulis dan diproses adalah nama buku. Penjual dan pembeli merupakan pelaku, sedangkan laptop merupakan alat yang digunakan untuk memproses data."
},
{
  id: 10,
  soal: "Penulisan deklarasi coding yang benar untuk tipe data string adalah ....",
  opsi_a: "string nama saya = \"nama\";",
  opsi_b: "string nama : \"nama saya\";",
  opsi_c: "String nama = \"namasaya\";",
  opsi_d: "String nama saya : \"nama\";",
  jawaban: "C",
  rationale: "Dalam bahasa Java, tipe data String harus diawali huruf kapital (String) dan penulisannya menggunakan format: String namaVariabel = \"nilai\";. Oleh karena itu, penulisan yang benar adalah String nama = \"namasaya\";."
},
{
  id: 11,
  soal: "Pada kompleksitas komputasi, adanya struktur data seharusnya proses komputasi menggunakan memori sekecil mungkin, yang dikenal dengan istilah ... complexity.",
  opsi_a: "space",
  opsi_b: "running",
  opsi_c: "time",
  opsi_d: "correctness",
  jawaban: "A",
  rationale: "Space Complexity adalah ukuran jumlah memori yang digunakan oleh suatu algoritma selama proses komputasi. Tujuannya adalah menggunakan memori seefisien mungkin. Time Complexity mengukur waktu eksekusi, sedangkan Correctness berkaitan dengan kebenaran hasil algoritma."
},
{
  id: 12,
  soal: "Penulisan deklarasi yang benar untuk array linked list dengan nama variabel topi adalah....",
  opsi_a: "List : new topi ArrayList();",
  opsi_b: "List topi = new ArrayList();",
  opsi_c: "List = new topi ArrayList();",
  opsi_d: "List topi : new ArrayList();",
  jawaban: "B",
  rationale: "Deklarasi ArrayList yang benar dalam Java menggunakan format TipeData namaVariabel = new Konstruktor();. Dengan nama variabel topi, penulisan yang paling tepat adalah List topi = new ArrayList();."
},
{
  id: 13,
  soal: "Berdasarkan data berikut (2, 4, 1, 29, 47, 5, 9, 3), jika akan dilakukan sorting dengan menggunakan algoritma merge-sort, maka tahap awal yang akan dilakukan yaitu memproses data tersebut menjadi ....",
  opsi_a: "(1, 29, 47, 5) dan (2, 4, 9, 3)",
  opsi_b: "(4, 1, 29, 47) dan (2, 5, 9, 3)",
  opsi_c: "(2, 4, 1, 29) dan (47, 5, 9, 3)",
  opsi_d: "(2, 4, 1, 47) dan (29, 5, 9, 3)",
  jawaban: "C",
  rationale: "Pada algoritma Merge Sort, langkah pertama adalah membagi data menjadi dua bagian yang sama besar. Data (2, 4, 1, 29, 47, 5, 9, 3) dibagi menjadi (2, 4, 1, 29) dan (47, 5, 9, 3)."
},
{
  id: 14,
  soal: "Berdasarkan data berikut (3, 2, 5, 3, 1, 0, 4, 4) dengan rentang data yaitu 0 sampai 5. Jika dilakukan sorting dengan menggunakan algoritma counting-sort, maka rangkaian data c yang dihasilkan ....",
  opsi_a: "(1, 1, 1, 1, 2, 2, 2)",
  opsi_b: "(0, 1, 2, 3, 4, 5)",
  opsi_c: "(0, 1, 2, 3, 3, 4, 4, 5)",
  opsi_d: "(1, 1, 1, 2, 2, 1)",
  jawaban: "D",
  rationale: "Pada algoritma Counting Sort, Data C berisi jumlah kemunculan (frekuensi) setiap nilai dalam rentang data. Dari data (3, 2, 5, 3, 1, 0, 4, 4), frekuensi untuk nilai 0 sampai 5 adalah: 0→1 kali, 1→1 kali, 2→1 kali, 3→2 kali, 4→2 kali, dan 5→1 kali. Sehingga Data C adalah (1, 1, 1, 2, 2, 1)."
},
{
  id: 15,
  soal: "Penyusunan data secara terurut dari nilai terkecil hingga terbesar, disebut dengan....",
  opsi_a: "ascending",
  opsi_b: "descending",
  opsi_c: "searching",
  opsi_d: "sorting",
  jawaban: "A",
  rationale: "Ascending adalah metode pengurutan data dari nilai terkecil ke nilai terbesar. Descending adalah kebalikannya, yaitu dari terbesar ke terkecil. Searching digunakan untuk pencarian data, sedangkan sorting adalah istilah umum untuk proses pengurutan data."
},
{
  id: 16,
  soal: "Garis yang menghubungkan setiap vertex pada graph disebut dengan ....",
  opsi_a: "weight",
  opsi_b: "path",
  opsi_c: "vertex",
  opsi_d: "edge",
  jawaban: "D",
  rationale: "Dalam teori graph, edge adalah garis atau sisi yang menghubungkan dua vertex (simpul). Vertex merupakan titik pada graph, path adalah lintasan yang terdiri dari satu atau lebih edge, sedangkan weight adalah nilai atau bobot yang dapat diberikan pada edge."
},
{
  id: 17,
  soal: "Pada sebuah tree dimana node hanya mempunyai satu edge yang menghubungkan ke satu node di atasnya. Node di atasnya tersebut adalah ....",
  opsi_a: "root",
  opsi_b: "parent",
  opsi_c: "path",
  opsi_d: "leaf",
  jawaban: "B",
  rationale: "Dalam struktur tree, node yang berada satu tingkat di atas dan terhubung langsung dengan suatu node disebut parent (induk). Root adalah node paling atas pada tree, path adalah lintasan antar node, sedangkan leaf adalah node yang tidak memiliki child."
},
{
  id: 18,
  soal: "Seorang pegawai sedang mencari data pada komputernya, dengan menuliskan nama file yang sedang dicari. Kata nama file pada proses searching dikenal dengan istilah....",
  opsi_a: "key",
  opsi_b: "edge",
  opsi_c: "low",
  opsi_d: "lock",
  jawaban: "A",
  rationale: "Dalam proses searching, kata atau data yang digunakan sebagai acuan pencarian disebut key (kunci pencarian). Pada kasus ini, nama file yang diketik untuk mencari data merupakan key yang digunakan oleh sistem untuk menemukan file yang dimaksud."
},
{
  id: 19,
  soal: "Penulisan deklarasi yang benar untuk array dua dimensi yang bertipe string, dengan nama array 'kata' adalah ....",
  opsi_a: "string[][] kata;",
  opsi_b: "String = [][] kata;",
  opsi_c: "String[][] kata;",
  opsi_d: "string = [][] kata;",
  jawaban: "C",
  rationale: "Dalam Java, tipe data String harus diawali huruf kapital. Deklarasi array dua dimensi menggunakan format TipeData[][] namaArray;. Oleh karena itu, penulisan yang benar adalah String[][] kata;."
},
{
  id: 20,
  soal: "Seorang pegawai kecamatan sedang memasukkan nama penduduk yang berada di Kecamatan tersebut dengan menggunakan seperangkat komputer. Berdasarkan contoh kasus tersebut, data yang sedang diproses adalah ....",
  opsi_a: "pegawai",
  opsi_b: "kecamatan",
  opsi_c: "memasukkan",
  opsi_d: "nama penduduk",
  jawaban: "D",
  rationale: "Data yang diproses adalah informasi yang diinput ke dalam sistem. Pada kasus ini, informasi yang sedang dimasukkan dan diolah oleh komputer adalah nama penduduk. Pegawai merupakan pelaku yang menginput data, kecamatan adalah lokasi, dan memasukkan adalah aktivitas yang dilakukan."
},
{
  id: 21,
  soal: "Penulisan deklarasi nilai bertipe data null yang benar adalah ....",
  opsi_a: "Integer nilai = null;",
  opsi_b: "Int nilai : null;",
  opsi_c: "string huruf : null;",
  opsi_d: "String nilai = null;",
  jawaban: "D",
  rationale: "Nilai null hanya dapat diberikan pada tipe data referensi (reference type). Dalam Java, String merupakan tipe data referensi sehingga dapat diberi nilai null dengan penulisan String nilai = null;. Pilihan B dan C menggunakan sintaks yang salah, sedangkan soal umumnya mengharapkan penggunaan String sebagai contoh deklarasi null yang benar."
},
{
  id: 22,
  soal: "Pada kompleksitas komputasi, interface struktur data harus dipastikan diimplementasikan sesuai dengan fungsinya, yang dikenal dengan istilah....",
  opsi_a: "complexity",
  opsi_b: "correctness",
  opsi_c: "space",
  opsi_d: "time",
  jawaban: "B",
  rationale: "Correctness adalah ukuran yang menunjukkan bahwa suatu algoritma, program, atau implementasi struktur data bekerja sesuai dengan fungsi dan spesifikasi yang telah ditentukan. Space berkaitan dengan penggunaan memori, Time berkaitan dengan waktu eksekusi, sedangkan Complexity adalah istilah umum untuk mengukur efisiensi algoritma."
},
{
  id: 23,
  soal: "Penulisan deklarasi yang benar untuk array linked list dengan nama variabel buku adalah ....",
  opsi_a: "List : new buku ArrayList();",
  opsi_b: "List = new buku ArrayList();",
  opsi_c: "List buku : new ArrayList();",
  opsi_d: "List buku = new ArrayList();",
  jawaban: "D",
  rationale: "Deklarasi ArrayList yang benar dalam Java menggunakan format TipeData namaVariabel = new Konstruktor();. Dengan nama variabel buku, penulisan yang tepat adalah List buku = new ArrayList();."
},
{
  id: 24,
  soal: "Berdasarkan data (4, 92, 5, 90, 2, 17, 8, 7), jika akan dilakukan sorting dengan menggunakan algoritma merge-sort, maka tahap awal yang akan dilakukan untuk mengurutkan data yaitu memproses data tersebut menjadi ....",
  opsi_a: "(92, 5, 90, 2) dan (4, 17, 8, 7)",
  opsi_b: "(4, 92, 5, 2) dan (90, 17, 8, 7)",
  opsi_c: "(2, 17, 8, 90) dan (4, 92, 5, 7)",
  opsi_d: "(4, 92, 5, 90) dan (2, 17, 8, 7)",
  jawaban: "D",
  rationale: "Pada algoritma Merge Sort, langkah pertama adalah membagi data menjadi dua bagian yang sama besar. Data (4, 92, 5, 90, 2, 17, 8, 7) dibagi menjadi (4, 92, 5, 90) dan (2, 17, 8, 7)."
},
{
  id: 25,
  soal: "Berdasarkan data berikut (5, 3, 2, 4, 1, 3, 0, 4) dengan rentang data yaitu 0 sampai 5. Jika dilakukan sorting dengan menggunakan algoritma counting-sort, maka rangkaian data c yang dihasilkan ....",
  opsi_a: "(0, 1, 2, 3, 4, 5)",
  opsi_b: "(1, 1, 1, 2, 2, 1)",
  opsi_c: "(0, 1, 2, 3, 3, 4, 4, 5)",
  opsi_d: "(1, 1, 1, 2, 2, 2)",
  jawaban: "B",
  rationale: "Pada algoritma Counting Sort, Data C berisi jumlah kemunculan (frekuensi) setiap nilai. Dari data (5, 3, 2, 4, 1, 3, 0, 4), frekuensi nilai 0 sampai 5 adalah: 0→1 kali, 1→1 kali, 2→1 kali, 3→2 kali, 4→2 kali, dan 5→1 kali. Sehingga Data C adalah (1, 1, 1, 2, 2, 1)."
},
{
  id: 26,
  soal: "Algoritma berikut yang termasuk ke dalam comparison-based sorting adalah ....",
  opsi_a: "low-sort",
  opsi_b: "quick-sort",
  opsi_c: "counting-sort",
  opsi_d: "radix-sort",
  jawaban: "B",
  rationale: "Quick Sort termasuk algoritma comparison-based sorting karena proses pengurutannya dilakukan dengan membandingkan nilai antar elemen. Sedangkan Counting Sort dan Radix Sort termasuk non-comparison-based sorting karena tidak mengandalkan perbandingan langsung antar elemen untuk melakukan pengurutan."
},
{
  id: 27,
  soal: "Nilai antara vertex yang adjacent disebut dengan ....",
  opsi_a: "path",
  opsi_b: "weight",
  opsi_c: "edge",
  opsi_d: "note",
  jawaban: "B",
  rationale: "Dalam teori graph, weight adalah nilai atau bobot yang diberikan pada edge yang menghubungkan dua vertex yang adjacent. Bobot ini dapat merepresentasikan jarak, biaya, waktu, atau nilai lainnya. Edge adalah garis penghubungnya, sedangkan path adalah lintasan yang terdiri dari satu atau lebih edge."
},
{
  id: 28,
  soal: "Setiap node pada tree yang dapat memiliki lebih dari 1 (satu) edge yang menghubungkan dengan node di bawahnya. Node di bawahnya disebut dengan ....",
  opsi_a: "path",
  opsi_b: "parent",
  opsi_c: "leaf",
  opsi_d: "child",
  jawaban: "D",
  rationale: "Dalam struktur tree, node yang berada di bawah suatu parent dan terhubung langsung dengannya disebut child (anak). Parent adalah node induk yang dapat memiliki satu atau lebih child. Path adalah lintasan antar node, sedangkan leaf adalah node yang tidak memiliki child."
},
{
  id: 29,
  soal: "Pada proses searching metode graph, vertex yang dicari dapat disebut dengan ....",
  opsi_a: "lock",
  opsi_b: "key",
  opsi_c: "weight",
  opsi_d: "path",
  jawaban: "B",
  rationale: "Dalam proses searching, data atau vertex yang menjadi target pencarian disebut key (kunci pencarian). Weight adalah bobot pada edge, path adalah lintasan antar vertex, sedangkan lock tidak berkaitan dengan konsep pencarian pada graph."
},
{
  id: 30,
  soal: "Penulisan deklarasi yang benar array satu dimensi yang bertipe String, dengan nama array negara, adalah ....",
  opsi_a: "String[] negara = new String[2];",
  opsi_b: "String[] = negara;",
  opsi_c: "string[] negara = new String[2];",
  opsi_d: "string[] = negara;",
  jawaban: "A",
  rationale: "Dalam Java, tipe data String harus ditulis dengan huruf kapital. Deklarasi array satu dimensi menggunakan format TipeData[] namaArray = new TipeData[ukuran]; sehingga penulisan yang benar adalah String[] negara = new String[2];."
},
{
  id: 31,
  soal: "Karyawan sebuah toko serba ada sedang menuliskan barang-barang yang akan dipesan melalui handphone toko tersebut. Berdasarkan contoh kasus tersebut, yang dimaksud dengan data yang sedang diproses adalah....",
  opsi_a: "Toko",
  opsi_b: "Pemilik toko",
  opsi_c: "Barang",
  opsi_d: "Handphone",
  jawaban: "C",
  rationale: "Data yang diproses adalah informasi yang dimasukkan, diolah, atau disimpan oleh sistem. Pada kasus ini, yang sedang ditulis dan diproses adalah data barang-barang yang akan dipesan. Toko dan pemilik toko bukan data yang diproses, sedangkan handphone hanya merupakan alat untuk memasukkan data."
},
{
  id: 32,
  soal: "Penulisan deklarasi coding yang benar untuk tipe data integer adalah ....",
  opsi_a: "int luas;",
  opsi_b: "Int Luas;",
  opsi_c: "int luas:",
  opsi_d: "Int Luas",
  jawaban: "A",
  rationale: "Dalam Java, tipe data integer ditulis dengan kata kunci int (huruf kecil). Deklarasi variabel yang benar menggunakan format tipeData namaVariabel; sehingga penulisan yang tepat adalah int luas;. Pilihan lain salah karena menggunakan huruf kapital pada int atau tanda baca yang tidak sesuai."
},
{
  id: 33,
  soal: "Operasi struktur data diusahakan memiliki nilai running time sekecil mungkin yang dikenal sebagai ... complexity.",
  opsi_a: "correctness",
  opsi_b: "running",
  opsi_c: "space",
  opsi_d: "time",
  jawaban: "D",
  rationale: "Time Complexity adalah ukuran yang digunakan untuk mengetahui seberapa lama waktu yang dibutuhkan suatu algoritma atau operasi struktur data untuk menyelesaikan tugasnya. Semakin kecil nilai time complexity, semakin efisien algoritma tersebut. Space Complexity berkaitan dengan penggunaan memori, sedangkan Correctness berkaitan dengan kebenaran hasil algoritma."
},
{
  id: 34,
  soal: "Berdasarkan tabel proses stack berikut, return value perintah pop() pada baris ke-3 adalah ....",
  gambar: "1.PNG",
  opsi_a: "-",
  opsi_b: "1",
  opsi_c: "4",
  opsi_d: "6",
  jawaban: "C",
  rationale: "Pada baris pertama dilakukan perintah push(4), artinya nilai 4 dimasukkan ke dalam stack. Setelah itu, perintah size() pada baris kedua menghasilkan nilai 1 karena stack berisi satu data. Pada baris ketiga dilakukan perintah pop(), yaitu mengambil sekaligus menghapus data paling atas dari stack. Karena data paling atas adalah 4, maka return value dari pop() adalah 4."
},

];

// =========================================================================================
// 2. LOGIKA PROGRAM UNTUK FEEDBACK INSTAN
// =========================================================================================

let currentQuestionIndex = 0;
let correctCount = 0;
// Menyimpan jawaban pengguna: {questionId: 'A', ...}
let userAnswers = {}; 
// Menyimpan status soal yang sudah dijawab: {questionId: true, ...}
let answeredQuestions = {};

const totalQuestions = dataSoal.length;
const quizContainer = document.getElementById('quiz-container');
const questionArea = document.getElementById('question-area');
const nextBtn = document.getElementById('next-btn');
const feedbackArea = document.getElementById('feedback-area');
const scoreDisplay = document.getElementById('correct-count');
const nextBtnText = document.querySelector('#navigation-area button');


// Fungsi untuk memuat dan menampilkan soal
function loadQuestion(index) {
    if (index >= totalQuestions) {
        showFinalResult();
        return;
    }

    currentQuestionIndex = index;
    feedbackArea.style.display = 'none'; // Sembunyikan feedback
    feedbackArea.innerHTML = ''; 

    const question = dataSoal[index];

    const options = [
        { label: 'A', text: question.opsi_a },
        { label: 'B', text: question.opsi_b },
        { label: 'C', text: question.opsi_c },
        { label: 'D', text: question.opsi_d }
    ];

    let optionsHtml = '';
    options.forEach(opt => {
        const isChecked = userAnswers[question.id] === opt.label ? 'checked' : '';
        const isDisabled = answeredQuestions[question.id] ? 'disabled' : '';
        const customClass = answeredQuestions[question.id] ? 'option-answered' : '';
        
        optionsHtml += `
            <input type="radio" id="q${question.id}_${opt.label}" name="q${question.id}" value="${opt.label}" ${isChecked} ${isDisabled}
                   onclick="handleAnswer(${question.id}, '${opt.label}')">
            <label for="q${question.id}_${opt.label}" class="option-label ${customClass}" id="label_q${question.id}_${opt.label}">
                <strong>${opt.label}.</strong> ${opt.text}
            </label>
        `;
    });

    questionArea.innerHTML = `
    <h3 class="question-number">Soal ${index + 1} dari ${totalQuestions}</h3>

    ${
      question.gambar
        ? `<img src="${question.gambar}" 
                alt="Gambar Soal" 
                class="question-image">`
        : ''
    }

    <p class="question-text">${question.soal}</p>

    <div class="options-container">
        ${optionsHtml}
    </div>
`;
    
    // Update tombol next
    nextBtnText.textContent = `Soal Selanjutnya (${index + 1}/${totalQuestions})`;
    nextBtn.disabled = !answeredQuestions[question.id]; // Nonaktifkan jika belum dijawab

    // Jika sudah dijawab, tampilkan kembali feedback dan highlight
    if (answeredQuestions[question.id]) {
        showFeedbackAndHighlight(question, userAnswers[question.id]);
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Fungsi untuk mencatat jawaban, memberikan feedback, dan highlight
function handleAnswer(questionId, selectedOption) {
    if (answeredQuestions[questionId]) return; // Cegah double-click
    
    userAnswers[questionId] = selectedOption;
    answeredQuestions[questionId] = true;
    const question = dataSoal.find(q => q.id === questionId);

    // 1. Cek Jawaban dan Hitung Skor
    const isCorrect = selectedOption === question.jawaban;
    if (isCorrect) {
        correctCount++;
    }
    scoreDisplay.textContent = correctCount;

    // 2. Tampilkan Feedback dan Highlight
    showFeedbackAndHighlight(question, selectedOption);

    // 3. Nonaktifkan semua radio button untuk soal ini
    document.getElementsByName(`q${questionId}`).forEach(radio => {
        radio.disabled = true;
    });

    // 4. Aktifkan tombol 'Selanjutnya'
    nextBtn.disabled = false;
    
    // Update tombol next text
    nextBtnText.textContent = `Soal Selanjutnya (${currentQuestionIndex + 1}/${totalQuestions})`;
}

function showFeedbackAndHighlight(question, selectedOption) {
    const isCorrect = selectedOption === question.jawaban;
    
    // Tampilkan pesan Benar/Salah
    feedbackArea.style.display = 'block';
    feedbackArea.className = isCorrect ? 'feedback-area feedback-correct' : 'feedback-area feedback-incorrect';
    
    const feedbackTitle = isCorrect ? 'Selamat, Jawaban Anda Benar!' : 'Maaf, Jawaban Anda Salah.';
    
    feedbackArea.innerHTML = `
        <h3>${feedbackTitle}</h3>
        <p>Jawaban yang Benar adalah <strong>${question.jawaban}</strong>.</p>
        <h4>Pembahasan:</h4>
        <p>${question.rationale}</p>
    `;

    // Highlight Opsi Jawaban
    const correctLabel = document.getElementById(`label_q${question.id}_${question.jawaban}`);
    
    // Hilangkan highlight sebelumnya (jika ada) dan tambahkan class answered
    document.getElementsByName(`q${question.id}`).forEach(radio => {
        const label = document.getElementById(`label_q${question.id}_${radio.value}`);
        label.classList.add('option-answered'); // Semua opsi sudah tidak bisa diklik
    });

    // Highlight jawaban yang benar (selalu hijau)
    if (correctLabel) {
        correctLabel.classList.add('correct-option');
    }
    
    // Jika salah, highlight jawaban pengguna (merah)
    if (!isCorrect) {
        const incorrectLabel = document.getElementById(`label_q${question.id}_${selectedOption}`);
        if (incorrectLabel) {
            incorrectLabel.classList.add('incorrect-option');
        }
    }
}


// Fungsi pindah ke soal berikutnya
function nextQuestion() {
    if (currentQuestionIndex < totalQuestions) {
        loadQuestion(currentQuestionIndex + 1);
    }
}

// Fungsi untuk menampilkan hasil akhir
function showFinalResult() {
    quizContainer.style.display = 'none';
    const resultArea = document.getElementById('final-result-area');
    resultArea.style.display = 'block';

    document.getElementById('total-questions').textContent = totalQuestions;
    document.getElementById('final-correct-answers').textContent = correctCount;
    document.getElementById('final-score').textContent = correctCount; // Skor = Jumlah Benar

    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// Inisialisasi: Muat soal pertama saat halaman selesai dimuat
window.onload = function() {
    if (totalQuestions > 0) {
        loadQuestion(currentQuestionIndex);
    }
};