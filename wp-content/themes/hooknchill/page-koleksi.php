<?php
/**
 * Template Name: Koleksi Publik
 * Description: Katalog publik kerajinan rajut Hooknchill dengan pencarian dan filter kategori.
 */
get_header();

$selected_category = isset( $_GET['kategori'] ) && is_string( $_GET['kategori'] ) ? sanitize_title( wp_unslash( $_GET['kategori'] ) ) : '';
$search_query      = isset( $_GET['cari'] ) && is_string( $_GET['cari'] ) ? sanitize_text_field( wp_unslash( $_GET['cari'] ) ) : '';
$min_price         = isset( $_GET['min_harga'] ) && is_scalar( $_GET['min_harga'] ) ? absint( wp_unslash( $_GET['min_harga'] ) ) : 0;
$max_price         = isset( $_GET['max_harga'] ) && is_scalar( $_GET['max_harga'] ) ? absint( wp_unslash( $_GET['max_harga'] ) ) : 0;
$sort              = isset( $_GET['urutan'] ) && is_string( $_GET['urutan'] ) ? sanitize_key( wp_unslash( $_GET['urutan'] ) ) : 'terbaru';
$stock_filter      = isset( $_GET['stok'] ) && is_string( $_GET['stok'] ) ? sanitize_key( wp_unslash( $_GET['stok'] ) ) : '';
$stock_filter      = in_array( $stock_filter, array( 'instock', 'outofstock' ), true ) ? $stock_filter : '';
$page              = isset( $_GET['halaman'] ) && is_scalar( $_GET['halaman'] ) ? max( 1, absint( wp_unslash( $_GET['halaman'] ) ) ) : 1;
$categories        = function_exists( 'get_terms' ) ? get_terms( array( 'taxonomy' => 'product_cat', 'hide_empty' => true ) ) : array();
$products_page     = null;
if ( is_wp_error( $categories ) ) {
	$categories = array();
}

if ( class_exists( 'WooCommerce' ) && function_exists( 'wc_get_products' ) ) {
	$sort_options = array(
		'terbaru'        => array( 'date', 'DESC' ),
		'harga-termurah' => array( 'price', 'ASC' ),
		'harga-termahal' => array( 'price', 'DESC' ),
		'nama'           => array( 'name', 'ASC' ),
	);
	if ( ! isset( $sort_options[ $sort ] ) ) {
		$sort = 'terbaru';
	}

	$query_args = array(
		'status'  => 'publish',
		'limit'   => 12,
		'page'    => $page,
		'paginate' => true,
		'orderby' => $sort_options[ $sort ][0],
		'order'   => $sort_options[ $sort ][1],
	);

	if ( $search_query ) {
		$query_args['s'] = $search_query;
	}
	if ( $selected_category ) {
		$query_args['category'] = array( $selected_category );
	}
	if ( $stock_filter ) {
		$query_args['stock_status'] = $stock_filter;
	}

	$price_filters = array( 'relation' => 'AND' );
	if ( $min_price > 0 ) {
		$price_filters[] = array( 'key' => '_price', 'value' => $min_price, 'compare' => '>=', 'type' => 'NUMERIC' );
	}
	if ( $max_price > 0 ) {
		$price_filters[] = array( 'key' => '_price', 'value' => $max_price, 'compare' => '<=', 'type' => 'NUMERIC' );
	}
	if ( count( $price_filters ) > 1 ) {
		$query_args['meta_query'] = $price_filters;
	}

	$products_page = wc_get_products( $query_args );
}
?>
<main id="main-content" class="catalog-page section-shell">
	<header class="catalog-header">
		<p class="eyebrow"><span class="eyebrow-line"></span><?php esc_html_e( 'Koleksi Hooknchill', 'hooknchill' ); ?></p>
		<h1><?php esc_html_e( 'Rajutan kecil, cerita yang panjang.', 'hooknchill' ); ?></h1>
		<p><?php echo class_exists( 'WooCommerce' ) ? esc_html__( 'Tas, amigurumi, dompet, dan tempat laptop yang dirajut satu per satu. Periksa harga dan ketersediaan pada tiap produk, atau mulai dari idemu sendiri.', 'hooknchill' ) : esc_html__( 'Katalog produk sedang disiapkan. Sementara itu, kamu dapat mengirim pertanyaan atau ide melalui formulir pesanan custom.', 'hooknchill' ); ?></p>
	</header>

	<?php if ( class_exists( 'WooCommerce' ) ) : ?>
	<form class="catalog-toolbar" method="get" action="<?php echo esc_url( get_permalink() ); ?>">
		<label class="screen-reader-text" for="catalog-search"><?php esc_html_e( 'Cari produk', 'hooknchill' ); ?></label>
		<input id="catalog-search" name="cari" type="search" value="<?php echo esc_attr( $search_query ); ?>" placeholder="<?php esc_attr_e( 'Cari tas, amigurumi, dompet...', 'hooknchill' ); ?>">
		<label class="screen-reader-text" for="catalog-category"><?php esc_html_e( 'Filter kategori', 'hooknchill' ); ?></label>
		<select id="catalog-category" name="kategori">
			<option value=""><?php esc_html_e( 'Semua kategori', 'hooknchill' ); ?></option>
			<?php foreach ( $categories as $category ) : ?>
				<option value="<?php echo esc_attr( $category->slug ); ?>" <?php selected( $selected_category, $category->slug ); ?>><?php echo esc_html( $category->name ); ?></option>
			<?php endforeach; ?>
		</select>
		<div class="catalog-price-field"><label for="catalog-min-price"><?php esc_html_e( 'Harga minimum', 'hooknchill' ); ?></label><input id="catalog-min-price" name="min_harga" type="number" min="0" step="1000" value="<?php echo esc_attr( $min_price ?: '' ); ?>" placeholder="<?php esc_attr_e( 'Rp min.', 'hooknchill' ); ?>"></div>
		<div class="catalog-price-field"><label for="catalog-max-price"><?php esc_html_e( 'Harga maksimum', 'hooknchill' ); ?></label><input id="catalog-max-price" name="max_harga" type="number" min="0" step="1000" value="<?php echo esc_attr( $max_price ?: '' ); ?>" placeholder="<?php esc_attr_e( 'Rp maks.', 'hooknchill' ); ?>"></div>
		<label class="screen-reader-text" for="catalog-stock"><?php esc_html_e( 'Filter ketersediaan', 'hooknchill' ); ?></label>
		<select id="catalog-stock" name="stok">
			<option value=""><?php esc_html_e( 'Semua ketersediaan', 'hooknchill' ); ?></option>
			<option value="instock" <?php selected( $stock_filter, 'instock' ); ?>><?php esc_html_e( 'Tersedia', 'hooknchill' ); ?></option>
			<option value="outofstock" <?php selected( $stock_filter, 'outofstock' ); ?>><?php esc_html_e( 'Habis', 'hooknchill' ); ?></option>
		</select>
		<label class="screen-reader-text" for="catalog-sort"><?php esc_html_e( 'Urutkan produk', 'hooknchill' ); ?></label>
		<select id="catalog-sort" name="urutan">
			<option value="terbaru" <?php selected( $sort, 'terbaru' ); ?>><?php esc_html_e( 'Terbaru', 'hooknchill' ); ?></option>
			<option value="harga-termurah" <?php selected( $sort, 'harga-termurah' ); ?>><?php esc_html_e( 'Harga terendah', 'hooknchill' ); ?></option>
			<option value="harga-termahal" <?php selected( $sort, 'harga-termahal' ); ?>><?php esc_html_e( 'Harga tertinggi', 'hooknchill' ); ?></option>
			<option value="nama" <?php selected( $sort, 'nama' ); ?>><?php esc_html_e( 'Nama A–Z', 'hooknchill' ); ?></option>
		</select>
		<button class="button button-primary" type="submit"><?php esc_html_e( 'Terapkan filter', 'hooknchill' ); ?><span aria-hidden="true">↗</span></button>
	</form>
	<?php endif; ?>

	<?php if ( $products_page && ! empty( $products_page->products ) ) : ?>
		<p class="catalog-result"><?php printf( esc_html( _n( '%s karya ditemukan', '%s karya ditemukan', $products_page->total, 'hooknchill' ) ), esc_html( number_format_i18n( $products_page->total ) ) ); ?></p>
		<div class="product-grid catalog-grid">
			<?php foreach ( $products_page->products as $product ) : ?>
				<article class="product-card catalog-card">
					<a class="product-image" href="<?php echo esc_url( $product->get_permalink() ); ?>" aria-label="<?php echo esc_attr( sprintf( __( 'Lihat %s', 'hooknchill' ), $product->get_name() ) ); ?>">
						<?php echo wp_kses_post( $product->get_image( 'woocommerce_thumbnail', array( 'loading' => 'lazy' ) ) ); ?>
						<span class="product-badge <?php echo $product->is_in_stock() ? '' : 'is-preorder'; ?>"><?php echo $product->is_in_stock() ? esc_html__( 'Tersedia', 'hooknchill' ) : esc_html__( 'Habis', 'hooknchill' ); ?></span>
					</a>
					<div class="product-meta">
						<a class="product-title" href="<?php echo esc_url( $product->get_permalink() ); ?>"><?php echo esc_html( $product->get_name() ); ?></a>
						<span class="product-price"><?php echo wp_kses_post( $product->get_price_html() ); ?></span>
					</div>
					<?php if ( $product->get_short_description() ) : ?><p class="catalog-desc"><?php echo esc_html( wp_trim_words( wp_strip_all_tags( $product->get_short_description() ), 20 ) ); ?></p><?php endif; ?>
					<a class="product-view" href="<?php echo esc_url( $product->get_permalink() ); ?>"><?php esc_html_e( 'Lihat detail', 'hooknchill' ); ?><span aria-hidden="true">↗</span></a>
				</article>
			<?php endforeach; ?>
		</div>
		<?php if ( $products_page->max_num_pages > 1 ) : ?>
			<nav class="catalog-pagination" aria-label="<?php esc_attr_e( 'Halaman koleksi', 'hooknchill' ); ?>">
				<?php
				echo wp_kses_post(
					paginate_links(
						array(
							'base'      => add_query_arg( 'halaman', '%#%', get_permalink() ),
							'format'    => '',
							'current'   => $page,
							'total'     => $products_page->max_num_pages,
							'add_args'  => array_filter( array( 'cari' => $search_query, 'kategori' => $selected_category, 'min_harga' => $min_price, 'max_harga' => $max_price, 'stok' => $stock_filter, 'urutan' => $sort ) ),
							'prev_text' => __( '‹ Sebelumnya', 'hooknchill' ),
							'next_text' => __( 'Berikutnya ›', 'hooknchill' ),
						)
					)
				);
				?>
			</nav>
		<?php endif; ?>
	<?php else : ?>
		<div class="empty-products catalog-empty">
			<span class="empty-mark" aria-hidden="true">✳</span>
			<p><?php echo class_exists( 'WooCommerce' ) ? esc_html__( 'Belum ada produk yang cocok dengan pencarianmu. Produk dan stok akan tampil di sini setelah katalog diperbarui.', 'hooknchill' ) : esc_html__( 'Katalog produk belum diaktifkan. Hubungi toko melalui formulir pesanan custom untuk bertanya tentang produk.', 'hooknchill' ); ?></p>
			<?php if ( class_exists( 'WooCommerce' ) && ( $search_query || $selected_category || $min_price || $max_price ) ) : ?><a class="text-link" href="<?php echo esc_url( get_permalink() ); ?>"><?php esc_html_e( 'Hapus filter', 'hooknchill' ); ?><span aria-hidden="true">→</span></a><?php endif; ?>
		</div>
	<?php endif; ?>

	<section class="custom-cta catalog-cta">
		<div>
			<p class="eyebrow"><?php esc_html_e( 'Tidak menemukan yang pas?', 'hooknchill' ); ?></p>
			<h2><?php esc_html_e( 'Kita rajut versimu sendiri.', 'hooknchill' ); ?></h2>
		</div>
		<a class="button button-primary" href="<?php echo esc_url( home_url( '/pesan-custom/' ) ); ?>"><?php esc_html_e( 'Mulai pesanan custom', 'hooknchill' ); ?><span aria-hidden="true">↗</span></a>
	</section>
</main>
<?php get_footer(); ?>
