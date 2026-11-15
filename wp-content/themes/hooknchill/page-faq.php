<?php
/**
 * Template Name: FAQ
 * Description: Halaman FAQ dan panduan perawatan produk rajut.
 */
get_header();
?>
<main id="main-content" class="content-shell">
	<section class="entry-content">
		<p class="eyebrow"><span class="eyebrow-line"></span><?php esc_html_e( 'FAQ & Perawatan', 'hooknchill' ); ?></p>
		<h1><?php esc_html_e( 'Pertanyaan Umum', 'hooknchill' ); ?></h1>
		<h3><?php esc_html_e( 'Berapa lama pengerjaan produk?', 'hooknchill' ); ?></h3>
		<p><?php esc_html_e( 'Status stok dan estimasi pengiriman dicantumkan pada detail produk jika informasinya tersedia. Untuk pesanan custom, estimasi disepakati setelah desain, harga, dan antrean pengerjaan ditinjau.', 'hooknchill' ); ?></p>
		<h3><?php esc_html_e( 'Bagaimana cara merawat produk rajut?', 'hooknchill' ); ?></h3>
		<p><?php esc_html_e( 'Ikuti petunjuk perawatan pada halaman produk karena cara perawatan dapat berbeda sesuai bahan dan konstruksi rajutan.', 'hooknchill' ); ?></p>
		<h3><?php esc_html_e( 'Bagaimana kebijakan pembatalan, retur, atau refund?', 'hooknchill' ); ?></h3>
		<p><?php esc_html_e( 'Ketentuan yang berlaku harus ditampilkan pada halaman kebijakan toko dan dikonfirmasi sebelum pembayaran. Pesanan custom dapat memiliki ketentuan berbeda yang disepakati tertulis sebelum pengerjaan.', 'hooknchill' ); ?></p>
		<h3><?php esc_html_e( 'Bagaimana cara memesan produk custom?', 'hooknchill' ); ?></h3>
		<p><?php esc_html_e( 'Isi formulir di halaman Pesan Custom. Tim akan meninjau permintaan dan menghubungi melalui kanal yang dicantumkan pada formulir. Formulir belum berarti pesanan diterima atau pembayaran dilakukan.', 'hooknchill' ); ?></p>
		<h3><?php esc_html_e( 'Bagaimana cara mengetahui biaya pengiriman?', 'hooknchill' ); ?></h3>
		<p><?php esc_html_e( 'Biaya pengiriman dan layanan kurir harus dikonfirmasi sebelum pembayaran. Jika informasi belum muncul di checkout, hubungi toko sebelum menyelesaikan pesanan.', 'hooknchill' ); ?></p>
	</section>
</main>
<?php get_footer(); ?>
