<?php
/**
 * Template Name: Kontak
 * Description: Halaman kontak Hooknchill.
 */
get_header();
$whatsapp_value = get_theme_mod( 'hooknchill_whatsapp_url', '' );
$email_value    = get_theme_mod( 'hooknchill_contact_email', '' );
$instagram_value = get_theme_mod( 'hooknchill_instagram_url', '' );
$tiktok_value   = get_theme_mod( 'hooknchill_tiktok_url', '' );
$hours_value    = get_theme_mod( 'hooknchill_support_hours', '' );
$whatsapp_url   = hooknchill_sanitize_whatsapp_url( is_string( $whatsapp_value ) ? $whatsapp_value : '' );
$contact_email  = is_string( $email_value ) ? sanitize_email( $email_value ) : '';
$instagram_url  = hooknchill_sanitize_instagram_url( is_string( $instagram_value ) ? $instagram_value : '' );
$tiktok_url     = hooknchill_sanitize_tiktok_url( is_string( $tiktok_value ) ? $tiktok_value : '' );
$support_hours  = is_string( $hours_value ) ? sanitize_text_field( $hours_value ) : '';
?>
<main id="main-content" class="content-shell">
	<section class="entry-content">
		<p class="eyebrow"><span class="eyebrow-line"></span><?php esc_html_e( 'Kontak', 'hooknchill' ); ?></p>
		<h1><?php esc_html_e( 'Ada yang ingin ditanyakan?', 'hooknchill' ); ?></h1>
		<p><?php esc_html_e( 'Pilih kanal kontak resmi yang tersedia. Untuk permintaan produk custom, kamu juga bisa mengisi formulir agar detailnya tercatat.', 'hooknchill' ); ?></p>
		<ul class="contact-options">
			<?php if ( $whatsapp_url ) : ?><li><h2><?php esc_html_e( 'WhatsApp', 'hooknchill' ); ?></h2><p><a href="<?php echo esc_url( $whatsapp_url ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Hubungi kami melalui WhatsApp', 'hooknchill' ); ?></a></p></li><?php endif; ?>
			<?php if ( $contact_email ) : ?><li><h2><?php esc_html_e( 'Email', 'hooknchill' ); ?></h2><p><a href="<?php echo esc_attr( 'mailto:' . $contact_email ); ?>"><?php echo esc_html( $contact_email ); ?></a></p></li><?php endif; ?>
			<?php if ( $support_hours ) : ?><li><h2><?php esc_html_e( 'Jam layanan', 'hooknchill' ); ?></h2><p><?php echo esc_html( $support_hours ); ?></p></li><?php endif; ?>
			<?php if ( $instagram_url || $tiktok_url ) : ?><li><h2><?php esc_html_e( 'Media sosial resmi', 'hooknchill' ); ?></h2><p><?php if ( $instagram_url ) : ?><a href="<?php echo esc_url( $instagram_url ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'Instagram', 'hooknchill' ); ?></a><?php endif; ?><?php if ( $instagram_url && $tiktok_url ) : ?> · <?php endif; ?><?php if ( $tiktok_url ) : ?><a href="<?php echo esc_url( $tiktok_url ); ?>" target="_blank" rel="noopener noreferrer"><?php esc_html_e( 'TikTok', 'hooknchill' ); ?></a><?php endif; ?></p></li><?php endif; ?>
		</ul>
		<?php if ( ! $whatsapp_url && ! $contact_email && ! $instagram_url && ! $tiktok_url ) : ?><p><?php esc_html_e( 'Kontak langsung belum tersedia. Silakan kirim pertanyaan melalui formulir pesanan custom.', 'hooknchill' ); ?></p><?php endif; ?>
		<p><a class="button button-primary" href="<?php echo esc_url( home_url( '/pesan-custom/' ) ); ?>"><?php esc_html_e( 'Kirim pertanyaan atau ide custom', 'hooknchill' ); ?><span aria-hidden="true">↗</span></a></p>
	</section>
</main>
<?php get_footer(); ?>
