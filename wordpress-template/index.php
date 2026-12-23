<?php
/**
 * Main template file for Two-Thirds Community Foundation theme
 */
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class('min-h-screen bg-[#FAF9F6] text-[#1A2D37] font-sans antialiased'); ?>>
    <?php wp_body_open(); ?>
    
    <script>
    window.wpPosts = [
        <?php
        $args = array('post_type' => 'post', 'posts_per_page' => -1, 'post_status' => 'publish');
        $query = new WP_Query($args);
        if ($query->have_posts()) :
            while ($query->have_posts()) : $query->the_post();
                $post_data = array(
                    'id' => strval(get_the_ID()),
                    'slug' => basename(get_permalink()),
                    'title' => get_the_title(),
                    'excerpt' => get_the_excerpt(),
                    'content' => array(wp_strip_all_tags(get_the_content())),
                    'date' => get_the_date('M j, Y'),
                    'author' => get_the_author(),
                    'readTime' => '5 min read',
                    'image' => get_the_post_thumbnail_url(get_the_ID(), 'full') ?: '',
                    'category' => 'Field Diaries'
                );
                echo json_encode($post_data) . ',';
            endwhile;
            wp_reset_postdata();
        endif;
        ?>
    ];

    window.wpImpactStories = [
        <?php
        $args = array('post_type' => 'impact_story', 'posts_per_page' => -1, 'post_status' => 'publish');
        $query = new WP_Query($args);
        if ($query->have_posts()) :
            while ($query->have_posts()) : $query->the_post();
                $quote = get_post_meta(get_the_ID(), 'impact_quote', true) ?: get_the_excerpt();
                $author_role = get_post_meta(get_the_ID(), 'author_role', true) ?: 'Community Member';
                $avatar_initials = get_post_meta(get_the_ID(), 'avatar_initials', true) ?: substr(get_the_title(), 0, 2);
                
                $story_data = array(
                    'id' => strval(get_the_ID()),
                    'slug' => basename(get_permalink()),
                    'title' => get_the_title(),
                    'excerpt' => get_the_excerpt(),
                    'content' => array(wp_strip_all_tags(get_the_content())),
                    'date' => get_the_date('M j, Y'),
                    'author' => get_the_title(),
                    'readTime' => '5 min read',
                    'image' => get_the_post_thumbnail_url(get_the_ID(), 'full') ?: '',
                    'category' => 'Impact Stories',
                    'quote' => $quote,
                    'authorRole' => $author_role,
                    'avatarInitials' => $avatar_initials
                );
                echo json_encode($story_data) . ',';
            endwhile;
            wp_reset_postdata();
        endif;
        ?>
    ];
    
    window.wpTeamMembers = [
        <?php
        $args = array(
            'post_type'      => 'team_member',
            'posts_per_page' => -1,
            'post_status'    => 'publish',
            'orderby'        => array('menu_order' => 'ASC', 'ID' => 'ASC'),
        );
        $query = new WP_Query($args);
        if ($query->have_posts()) :
            while ($query->have_posts()) : $query->the_post();
                $mid = get_the_ID();
                $role = get_post_meta($mid, 'member_role', true) ?: 'Team Member';
                $bio = get_post_meta($mid, 'member_bio', true) ?: '';
                $initials = get_post_meta($mid, 'member_initials', true) ?: substr(get_the_title(), 0, 2);
                $member_order = intval(get_post_field('menu_order', $mid));

                $terms = wp_get_post_terms($mid, 'team_section');
                $sections = array();
                if (!is_wp_error($terms) && !empty($terms)) {
                    foreach ($terms as $term) {
                        $order_meta = get_term_meta($term->term_id, 'section_order', true);
                        $sections[] = array(
                            'id'          => $term->slug,
                            'name'        => $term->name,
                            'description' => $term->description,
                            'order'       => '' !== $order_meta ? intval($order_meta) : 10,
                        );
                    }
                    usort($sections, function($a, $b) {
                        if ($a['order'] === $b['order']) {
                            return strcasecmp($a['name'], $b['name']);
                        }
                        return $a['order'] - $b['order'];
                    });
                }
                $primary_section = !empty($sections) ? $sections[0] : null;

                $member_data = array(
                    'name'               => get_the_title(),
                    'role'               => $role,
                    'bio'                => $bio,
                    'initials'           => $initials,
                    'image'              => get_the_post_thumbnail_url($mid, 'full') ?: '',
                    'order'              => $member_order,
                    'section'            => $primary_section ? $primary_section['name'] : '',
                    'sectionOrder'       => $primary_section ? $primary_section['order'] : 9999,
                    'sectionDescription' => $primary_section ? $primary_section['description'] : '',
                    'sections'           => $sections,
                );
                echo wp_json_encode($member_data) . ',';
            endwhile;
            wp_reset_postdata();
        endif;
        ?>
    ];

    window.wpEvents = [
        <?php
        $args = array('post_type' => 'event', 'posts_per_page' => -1, 'post_status' => 'publish');
        $query = new WP_Query($args);
        if ($query->have_posts()) :
            while ($query->have_posts()) : $query->the_post();
                $date = get_post_meta(get_the_ID(), 'event_date', true) ?: '';
                $time = get_post_meta(get_the_ID(), 'event_time', true) ?: '';
                $location = get_post_meta(get_the_ID(), 'event_location', true) ?: '';
                $link = get_post_meta(get_the_ID(), 'event_link', true) ?: '';
                
                $event_data = array(
                    'id' => strval(get_the_ID()),
                    'title' => get_the_title(),
                    'description' => wp_strip_all_tags(get_the_content()),
                    'date' => $date,
                    'time' => $time,
                    'location' => $location,
                    'link' => $link ?: get_permalink(),
                    'image' => get_the_post_thumbnail_url(get_the_ID(), 'full') ?: ''
                );
                echo json_encode($event_data) . ',';
            endwhile;
            wp_reset_postdata();
        endif;
        ?>
    ];

    window.wpCampaigns = [
        <?php
        $campaign_args = array(
            'post_type'      => 'campaign',
            'posts_per_page' => -1,
            'post_status'    => 'publish',
            'orderby'        => array('menu_order' => 'ASC', 'date' => 'DESC'),
        );
        $campaign_query = new WP_Query($campaign_args);
        if ($campaign_query->have_posts()) :
            while ($campaign_query->have_posts()) : $campaign_query->the_post();
                $cid            = get_the_ID();
                $button_id      = get_post_meta($cid, 'campaign_razorpay_button_id', true) ?: '';
                $razorpay_url   = get_post_meta($cid, 'campaign_razorpay_url', true) ?: '';
                $target_amount  = intval(get_post_meta($cid, 'campaign_target_amount', true));
                $raised_amount  = intval(get_post_meta($cid, 'campaign_raised_amount', true));
                $donor_count    = intval(get_post_meta($cid, 'campaign_donor_count', true));
                $category       = get_post_meta($cid, 'campaign_category', true) ?: 'Education';
                $timeline       = get_post_meta($cid, 'campaign_timeline', true) ?: 'Active Campaign';
                $status         = get_post_meta($cid, 'campaign_status', true) ?: 'active';
                $is_featured    = ('1' === get_post_meta($cid, 'campaign_featured', true));
                $is_80g_raw     = get_post_meta($cid, 'campaign_is_80g', true);
                $is_80g         = ('' === $is_80g_raw) ? true : ('1' === $is_80g_raw);
                $impact_raw     = get_post_meta($cid, 'campaign_impact_items', true) ?: '';
                $impact_items   = array_values(array_filter(array_map('trim', preg_split('/\r\n|\r|\n/', $impact_raw))));
                $full_desc      = wp_strip_all_tags(get_the_content());
                $short_excerpt  = has_excerpt($cid) ? wp_strip_all_tags(get_the_excerpt()) : wp_trim_words($full_desc, 26, '...');

                $campaign_data = array(
                    'id'              => strval($cid),
                    'slug'            => get_post_field('post_name', $cid) ?: sanitize_title(get_the_title()),
                    'title'           => get_the_title(),
                    'excerpt'         => $short_excerpt,
                    'description'     => $full_desc ?: $short_excerpt,
                    'category'        => $category,
                    'timeline'        => $timeline,
                    'status'          => $status,
                    'isFeatured'      => $is_featured,
                    'is80G'           => $is_80g,
                    'targetAmount'    => $target_amount > 0 ? $target_amount : 100000,
                    'raisedAmount'    => max(0, $raised_amount),
                    'donorCount'      => max(0, $donor_count),
                    'razorpayButtonId'=> $button_id,
                    'razorpayUrl'     => $razorpay_url,
                    'image'           => get_the_post_thumbnail_url($cid, 'full') ?: '',
                    'impactItems'     => $impact_items,
                );
                echo wp_json_encode($campaign_data) . ',';
            endwhile;
            wp_reset_postdata();
        endif;
        ?>
    ];

    window.wpRazorpayConfig = <?php
        $badge_opt = get_option('twothirds_crowdfunding_badge', 'Active Campaigns');
        if ('' === $badge_opt || 'Community Crowdfunding' === $badge_opt) {
            $badge_opt = 'Active Campaigns';
        }
        echo wp_json_encode(array(
            'enabled'         => ('0' !== get_option('twothirds_crowdfunding_enabled', '1')),
            'mode'            => get_option('twothirds_razorpay_mode', 'test'),
            'keyId'           => get_option('twothirds_razorpay_key_id', ''),
            'defaultButtonId' => get_option('twothirds_razorpay_default_button_id', ''),
            'badge'           => $badge_opt,
            'title'           => get_option('twothirds_crowdfunding_title', 'Fuel Grassroots Coastal Change') ?: 'Fuel Grassroots Coastal Change',
            'subtitle'        => get_option('twothirds_crowdfunding_subtitle', 'Support verified coastal initiatives in Perumathura directly through Razorpay. Eligible donations qualify for Section 80G tax exemption.') ?: 'Support verified coastal initiatives in Perumathura directly through Razorpay. Eligible donations qualify for Section 80G tax exemption.',
        ));
    ?>;
    </script>

    <div id="root"></div>

    <?php wp_footer(); ?>
</body>
</html>
