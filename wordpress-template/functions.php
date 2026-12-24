<?php
/**
 * Functions and definitions for Two-Thirds Community Foundation theme
 */

function twothirds_theme_setup() {
    // Add support for document title tag
    add_theme_support( 'title-tag' );
    
    // Add support for post thumbnails / featured images
    add_theme_support( 'post-thumbnails' );
}
add_action( 'after_setup_theme', 'twothirds_theme_setup' );

function twothirds_theme_scripts() {
    // Enqueue main stylesheet compiled by Vite
    wp_enqueue_style( 
        'twothirds-styles', 
        get_template_directory_uri() . '/assets/index.css', 
        array(), 
        '1.0.0' 
    );
    
    // Enqueue main script compiled by Vite
    wp_enqueue_script( 
        'twothirds-js', 
        get_template_directory_uri() . '/assets/index.js', 
        array(), 
        '1.0.0', 
        true 
    );
    
    // Pass the theme directory URI to the React app for asset resolution
    wp_localize_script( 
        'twothirds-js', 
        'wpTheme', 
        array(
            'themeUrl' => get_template_directory_uri()
        ) 
    );
}
add_action( 'wp_enqueue_scripts', 'twothirds_theme_scripts' );

/**
 * Filter the script tag to add type="module" for Vite's ES module enqueuing.
 */
function twothirds_add_module_to_script( $tag, $handle, $src ) {
    if ( 'twothirds-js' === $handle ) {
        $tag = '<script type="module" src="' . esc_url( $src ) . '" id="twothirds-js-js"></script>';
    }
    return $tag;
}
add_filter( 'script_loader_tag', 'twothirds_add_module_to_script', 10, 3 );

/**
 * Register Team Members Custom Post Type
 */
function twothirds_register_team_cpt() {
    $labels = array(
        'name'               => _x( 'Our Team', 'post type general name' ),
        'singular_name'      => _x( 'Team Member', 'post type singular name' ),
        'menu_name'          => _x( 'Our Team', 'admin menu' ),
        'name_admin_bar'     => _x( 'Team Member', 'add new on admin bar' ),
        'add_new'            => _x( 'Add New', 'team member' ),
        'add_new_item'       => __( 'Add New Team Member' ),
        'new_item'           => __( 'New Team Member' ),
        'edit_item'          => __( 'Edit Team Member' ),
        'view_item'          => __( 'View Team Member' ),
        'all_items'          => __( 'All Team Members' ),
        'search_items'       => __( 'Search Team Members' ),
        'not_found'          => __( 'No team members found.' ),
        'not_found_in_trash' => __( 'No team members found in Trash.' )
    );

    $args = array(
        'labels'             => $labels,
        'public'             => true,
        'publicly_queryable' => false,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array( 'slug' => 'team-member' ),
        'capability_type'    => 'post',
        'has_archive'        => false,
        'hierarchical'       => false,
        'menu_position'      => 26,
        'menu_icon'          => 'dashicons-groups',
        'supports'           => array( 'title', 'editor', 'thumbnail', 'page-attributes', 'custom-fields' )
    );

    register_post_type( 'team_member', $args );
}
add_action( 'init', 'twothirds_register_team_cpt' );

/**
 * Register Team Headings Taxonomy for Grouping Team Members under Separate Headings
 */
function twothirds_register_team_section_taxonomy() {
    $labels = array(
        'name'              => _x( 'Team Headings', 'taxonomy general name' ),
        'singular_name'     => _x( 'Team Heading', 'taxonomy singular name' ),
        'search_items'      => __( 'Search Headings' ),
        'all_items'         => __( 'All Headings' ),
        'parent_item'       => __( 'Parent Heading' ),
        'parent_item_colon' => __( 'Parent Heading:' ),
        'edit_item'         => __( 'Edit Team Heading' ),
        'update_item'       => __( 'Update Team Heading' ),
        'add_new_item'      => __( 'Add New Team Heading' ),
        'new_item_name'     => __( 'New Team Heading Name' ),
        'menu_name'         => __( 'Team Headings' ),
    );

    register_taxonomy( 'team_section', array( 'team_member' ), array(
        'hierarchical'      => true,
        'labels'            => $labels,
        'public'            => false,
        'show_ui'           => true,
        'show_admin_column' => true,
        'show_in_quick_edit'=> true,
        'query_var'         => false,
        'rewrite'           => false,
    ) );
}
add_action( 'init', 'twothirds_register_team_section_taxonomy', 15 );

/**
 * Add Display Order field to Team Headings (team_section taxonomy)
 */
function twothirds_team_section_add_order_field() {
    echo '<div class="form-field">';
    echo '<label for="section_order">' . esc_html__( 'Heading Display Order' ) . '</label>';
    echo '<input type="number" min="0" step="1" name="section_order" id="section_order" value="1" class="small-text" />';
    echo '<p class="description">' . esc_html__( 'Lower numbers appear first on the Our Team page (e.g. 1, 2, 3). Optional: add a Description above to display a subtitle under this heading.' ) . '</p>';
    echo '</div>';
}
add_action( 'team_section_add_form_fields', 'twothirds_team_section_add_order_field' );

function twothirds_team_section_edit_order_field( $term ) {
    $order = get_term_meta( $term->term_id, 'section_order', true );
    $order_val = '' !== $order ? intval( $order ) : 1;
    echo '<tr class="form-field">';
    echo '<th scope="row"><label for="section_order">' . esc_html__( 'Heading Display Order' ) . '</label></th>';
    echo '<td><input type="number" min="0" step="1" name="section_order" id="section_order" value="' . esc_attr( $order_val ) . '" class="small-text" />';
    echo '<p class="description">' . esc_html__( 'Controls the order in which this heading appears on the Our Team page (lower numbers appear first).' ) . '</p></td>';
    echo '</tr>';
}
add_action( 'team_section_edit_form_fields', 'twothirds_team_section_edit_order_field' );

function twothirds_save_team_section_order( $term_id ) {
    if ( isset( $_POST['section_order'] ) ) {
        update_term_meta( $term_id, 'section_order', absint( $_POST['section_order'] ) );
    }
}
function twothirds_set_default_team_section_order( $term_id ) {
    if ( ! isset( $_POST['section_order'] ) ) {
        update_term_meta( $term_id, 'section_order', 10 );
    }
}
add_action( 'created_team_section', 'twothirds_save_team_section_order' );
add_action( 'created_team_section', 'twothirds_set_default_team_section_order', 20 );
add_action( 'edited_team_section', 'twothirds_save_team_section_order' );

/**
 * Add Order column to Our Team -> Team Headings list table
 */
function twothirds_team_section_columns( $columns ) {
    $new_columns = array();
    foreach ( $columns as $key => $label ) {
        $new_columns[ $key ] = $label;
        if ( 'name' === $key ) {
            $new_columns['section_order'] = __( 'Order' );
        }
    }
    return $new_columns;
}
add_filter( 'manage_edit-team_section_columns', 'twothirds_team_section_columns' );

function twothirds_team_section_column_content( $content, $column_name, $term_id ) {
    if ( 'section_order' === $column_name ) {
        $order = get_term_meta( $term_id, 'section_order', true );
        return '<strong>' . esc_html( '' !== $order ? intval( $order ) : 10 ) . '</strong>';
    }
    return $content;
}
add_filter( 'manage_team_section_custom_column', 'twothirds_team_section_column_content', 10, 3 );

/**
 * Add Meta Boxes for Team Members Details
 */
function twothirds_team_member_meta_boxes() {
    add_meta_box(
        'team_member_details',
        __( 'Team Member Details' ),
        'twothirds_team_member_meta_box_callback',
        'team_member',
        'normal',
        'high'
    );
}
add_action( 'add_meta_boxes', 'twothirds_team_member_meta_boxes' );

// Callback function to render the meta box form in WP dashboard
function twothirds_team_member_meta_box_callback( $post ) {
    wp_nonce_field( 'twothirds_save_team_member_meta', 'twothirds_team_member_meta_nonce' );

    $role = get_post_meta( $post->ID, 'member_role', true );
    $bio = get_post_meta( $post->ID, 'member_bio', true );
    $initials = get_post_meta( $post->ID, 'member_initials', true );
    $order = intval( $post->menu_order );

    echo '<table class="form-table">';
    echo '<tr>';
    echo '<th><label for="member_role">' . __( 'Role / Designation' ) . '</label></th>';
    echo '<td><input type="text" id="member_role" name="member_role" value="' . esc_attr( $role ) . '" class="regular-text" placeholder="e.g. Founder & Director" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="member_initials">' . __( 'Initials Badge' ) . '</label></th>';
    echo '<td><input type="text" id="member_initials" name="member_initials" value="' . esc_attr( $initials ) . '" class="small-text" maxlength="2" placeholder="e.g. AS" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="member_order">' . __( 'Display Order' ) . '</label></th>';
    echo '<td>';
    echo '<input type="hidden" name="member_order_prev" value="' . esc_attr( $order ) . '" />';
    echo '<input type="number" min="0" step="1" id="member_order" name="member_order" value="' . esc_attr( $order ) . '" class="small-text" />';
    echo '<p class="description">' . esc_html__( 'Lower numbers appear first (e.g. 1, 2, 3...). You can also edit Order via Quick Edit or Page Attributes. Assign separate headings using the Team Headings panel on the right sidebar.' ) . '</p>';
    echo '</td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="member_bio">' . __( 'Biography' ) . '</label></th>';
    echo '<td><textarea id="member_bio" name="member_bio" rows="4" style="width: 100%;" placeholder="Short bio about the member...">' . esc_textarea( $bio ) . '</textarea></td>';
    echo '</tr>';
    echo '</table>';
}

// Save the meta box values when the post is saved
function twothirds_save_team_member_meta( $post_id ) {
    if ( ! isset( $_POST['twothirds_team_member_meta_nonce'] ) || ! wp_verify_nonce( $_POST['twothirds_team_member_meta_nonce'], 'twothirds_save_team_member_meta' ) ) {
        return;
    }

    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
        return;
    }

    if ( 'team_member' !== get_post_type( $post_id ) ) {
        return;
    }

    if ( ! current_user_can( 'edit_post', $post_id ) ) {
        return;
    }

    if ( isset( $_POST['member_role'] ) ) {
        update_post_meta( $post_id, 'member_role', sanitize_text_field( wp_unslash( $_POST['member_role'] ) ) );
    }
    if ( isset( $_POST['member_initials'] ) ) {
        update_post_meta( $post_id, 'member_initials', sanitize_text_field( wp_unslash( $_POST['member_initials'] ) ) );
    }
    if ( isset( $_POST['member_bio'] ) ) {
        update_post_meta( $post_id, 'member_bio', sanitize_textarea_field( wp_unslash( $_POST['member_bio'] ) ) );
    }

    // Sync Display Order with native menu_order only when explicitly changed inside Team Member Details
    if ( isset( $_POST['member_order'], $_POST['member_order_prev'] ) ) {
        $new_order  = absint( $_POST['member_order'] );
        $prev_order = absint( $_POST['member_order_prev'] );
        if ( $new_order !== $prev_order ) {
            remove_action( 'save_post', 'twothirds_save_team_member_meta' );
            wp_update_post( array(
                'ID'         => $post_id,
                'menu_order' => $new_order,
            ) );
            add_action( 'save_post', 'twothirds_save_team_member_meta' );
        }
    }
}
add_action( 'save_post', 'twothirds_save_team_member_meta' );

/**
 * Custom Admin Columns & Sorting in Our Team -> All Team Members
 */
function twothirds_team_member_admin_columns( $columns ) {
    $new_columns = array();
    foreach ( $columns as $key => $label ) {
        $new_columns[ $key ] = $label;
        if ( 'title' === $key ) {
            $new_columns['member_role']  = __( 'Role' );
            $new_columns['member_order'] = __( 'Order' );
        }
    }
    return $new_columns;
}
add_filter( 'manage_team_member_posts_columns', 'twothirds_team_member_admin_columns' );

function twothirds_team_member_admin_column_content( $column, $post_id ) {
    if ( 'member_role' === $column ) {
        echo esc_html( get_post_meta( $post_id, 'member_role', true ) ?: '—' );
    } elseif ( 'member_order' === $column ) {
        echo '<strong>' . esc_html( intval( get_post_field( 'menu_order', $post_id ) ) ) . '</strong>';
    }
}
add_action( 'manage_team_member_posts_custom_column', 'twothirds_team_member_admin_column_content', 10, 2 );

function twothirds_team_member_sortable_columns( $columns ) {
    $columns['member_order'] = 'menu_order';
    return $columns;
}
add_filter( 'manage_edit-team_member_sortable_columns', 'twothirds_team_member_sortable_columns' );

function twothirds_team_member_default_admin_order( $query ) {
    if ( is_admin() && $query->is_main_query() && 'team_member' === $query->get( 'post_type' ) && ! $query->get( 'orderby' ) ) {
        $query->set( 'orderby', array( 'menu_order' => 'ASC', 'ID' => 'ASC' ) );
    }
}
add_action( 'pre_get_posts', 'twothirds_team_member_default_admin_order' );

/**
 * Count total posts of a given type across all statuses (including Trash)
 */
function twothirds_count_all_posts( $post_type ) {
    $counts = wp_count_posts( $post_type );
    if ( ! $counts ) {
        return 0;
    }
    return intval( $counts->publish )
        + intval( $counts->draft )
        + intval( $counts->pending )
        + intval( $counts->private )
        + intval( $counts->future )
        + intval( $counts->trash );
}

/**
 * Automatically insert default team members once on initial setup
 */
function twothirds_insert_default_team_members() {
    $already_seeded = ( '1' === get_option( 'twothirds_default_team_seeded', '0' ) );
    $order_migrated = ( '1' === get_option( 'twothirds_team_order_migrated', '0' ) );

    if ( $already_seeded && $order_migrated ) {
        return;
    }

    $default_members = array(
        array(
            'name'     => 'Ahmed Sajid',
            'role'     => 'Founder & Director',
            'bio'      => 'Professional Social Worker with years of field experience in coastal community organizing.',
            'initials' => 'AS',
            'order'    => 1
        ),
        array(
            'name'     => 'Lijin Lowrence',
            'role'     => 'Director',
            'bio'      => 'Global technology professional based in the USA, managing international partnerships.',
            'initials' => 'LL',
            'order'    => 2
        ),
        array(
            'name'     => 'Jaseemul Farhan',
            'role'     => 'Co-founder',
            'bio'      => 'PhD Scholar at Jamia Millia Islamia, leading research and advocacy projects.',
            'initials' => 'JF',
            'order'    => 3
        ),
        array(
            'name'     => 'Khaleel Hamadan',
            'role'     => 'Member',
            'bio'      => 'Architect based in Turkey, advising on eco-friendly community infrastructure projects.',
            'initials' => 'KH',
            'order'    => 4
        ),
        array(
            'name'     => 'Adil Bin A. V.',
            'role'     => 'Digital Systems Architect',
            'bio'      => 'Systems architect, designing digital platforms and technical flows for community programmes.',
            'initials' => 'AB',
            'order'    => 5
        )
    );

    $existing_total = twothirds_count_all_posts( 'team_member' );

    if ( ! $already_seeded && 0 === $existing_total ) {
        foreach ( $default_members as $member ) {
            $post_id = wp_insert_post( array(
                'post_title'  => $member['name'],
                'post_status' => 'publish',
                'post_type'   => 'team_member',
                'menu_order'  => $member['order']
            ) );

            if ( $post_id && ! is_wp_error( $post_id ) ) {
                update_post_meta( $post_id, 'member_role', $member['role'] );
                update_post_meta( $post_id, 'member_bio', $member['bio'] );
                update_post_meta( $post_id, 'member_initials', $member['initials'] );
            }
        }
        update_option( 'twothirds_default_team_seeded', '1' );
        update_option( 'twothirds_team_order_migrated', '1' );
        return;
    }

    // Existing install: backfill default menu_order once for entries still at 0 without recreating deleted members.
    if ( ! $order_migrated ) {
        foreach ( $default_members as $member ) {
            $query = new WP_Query( array(
                'post_type'      => 'team_member',
                'title'          => $member['name'],
                'post_status'    => array( 'publish', 'pending', 'draft', 'future', 'private' ),
                'posts_per_page' => 1
            ) );

            if ( $query->have_posts() ) {
                $existing = $query->posts[0];
                if ( 0 === intval( $existing->menu_order ) ) {
                    remove_action( 'save_post', 'twothirds_save_team_member_meta' );
                    wp_update_post( array(
                        'ID'         => $existing->ID,
                        'menu_order' => $member['order'],
                    ) );
                    add_action( 'save_post', 'twothirds_save_team_member_meta' );
                }
            }
            wp_reset_postdata();
        }
        update_option( 'twothirds_team_order_migrated', '1' );
    }

    if ( ! $already_seeded ) {
        update_option( 'twothirds_default_team_seeded', '1' );
    }
}
add_action( 'init', 'twothirds_insert_default_team_members', 30 );

/**
 * Register Events Custom Post Type
 */
function twothirds_register_event_cpt() {
    $labels = array(
        'name'               => _x( 'Events', 'post type general name' ),
        'singular_name'      => _x( 'Event', 'post type singular name' ),
        'menu_name'          => _x( 'Events', 'admin menu' ),
        'name_admin_bar'     => _x( 'Event', 'add new on admin bar' ),
        'add_new'            => _x( 'Add New', 'event' ),
        'add_new_item'       => __( 'Add New Event' ),
        'new_item'           => __( 'New Event' ),
        'edit_item'          => __( 'Edit Event' ),
        'view_item'          => __( 'View Event' ),
        'all_items'          => __( 'All Events' ),
        'search_items'       => __( 'Search Events' ),
        'not_found'          => __( 'No events found.' ),
        'not_found_in_trash' => __( 'No events found in Trash.' )
    );

    $args = array(
        'labels'             => $labels,
        'public'             => true,
        'publicly_queryable' => false,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array( 'slug' => 'event' ),
        'capability_type'    => 'post',
        'has_archive'        => false,
        'hierarchical'       => false,
        'menu_position'      => 27,
        'menu_icon'          => 'dashicons-calendar-alt',
        'supports'           => array( 'title', 'editor', 'thumbnail', 'custom-fields' )
    );

    register_post_type( 'event', $args );
}
add_action( 'init', 'twothirds_register_event_cpt' );

/**
 * Add Meta Boxes for Event Details
 */
function twothirds_event_meta_boxes() {
    add_meta_box(
        'event_details',
        __( 'Event Details' ),
        'twothirds_event_meta_box_callback',
        'event',
        'normal',
        'high'
    );
}
add_action( 'add_meta_boxes', 'twothirds_event_meta_boxes' );

// Callback function to render the meta box form in WP dashboard
function twothirds_event_meta_box_callback( $post ) {
    wp_nonce_field( 'twothirds_save_event_meta', 'twothirds_event_meta_nonce' );

    $date = get_post_meta( $post->ID, 'event_date', true );
    $time = get_post_meta( $post->ID, 'event_time', true );
    $location = get_post_meta( $post->ID, 'event_location', true );
    $link = get_post_meta( $post->ID, 'event_link', true );

    echo '<table class="form-table">';
    echo '<tr>';
    echo '<th><label for="event_date">' . __( 'Event Date' ) . '</label></th>';
    echo '<td><input type="text" id="event_date" name="event_date" value="' . esc_attr( $date ) . '" class="regular-text" placeholder="e.g. July 24, 2026" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="event_time">' . __( 'Event Time / Duration' ) . '</label></th>';
    echo '<td><input type="text" id="event_time" name="event_time" value="' . esc_attr( $time ) . '" class="regular-text" placeholder="e.g. 07:30 AM - 11:30 AM" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="event_location">' . __( 'Location / Venue' ) . '</label></th>';
    echo '<td><input type="text" id="event_location" name="event_location" value="' . esc_attr( $location ) . '" class="regular-text" placeholder="e.g. Perumathura Estuary, Trivandrum" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="event_link">' . __( 'Registration / Details Link' ) . '</label></th>';
    echo '<td><input type="url" id="event_link" name="event_link" value="' . esc_url( $link ) . '" class="regular-text" placeholder="e.g. https://forms.gle/..." /></td>';
    echo '</tr>';
    echo '</table>';
}

// Save the meta box values when the post is saved
function twothirds_save_event_meta( $post_id ) {
    if ( ! isset( $_POST['twothirds_event_meta_nonce'] ) || ! wp_verify_nonce( $_POST['twothirds_event_meta_nonce'], 'twothirds_save_event_meta' ) ) {
        return;
    }

    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
        return;
    }

    if ( ! current_user_can( 'edit_post', $post_id ) ) {
        return;
    }

    if ( isset( $_POST['event_date'] ) ) {
        update_post_meta( $post_id, 'event_date', sanitize_text_field( $_POST['event_date'] ) );
    }
    if ( isset( $_POST['event_time'] ) ) {
        update_post_meta( $post_id, 'event_time', sanitize_text_field( $_POST['event_time'] ) );
    }
    if ( isset( $_POST['event_location'] ) ) {
        update_post_meta( $post_id, 'event_location', sanitize_text_field( $_POST['event_location'] ) );
    }
    if ( isset( $_POST['event_link'] ) ) {
        update_post_meta( $post_id, 'event_link', esc_url_raw( $_POST['event_link'] ) );
    }
}
add_action( 'save_post', 'twothirds_save_event_meta' );



/**
 * Register Slack Webhook Settings Field in Settings -> General
 */
function twothirds_register_slack_settings() {
    register_setting( 'general', 'twothirds_slack_webhook_url', array(
        'type' => 'string',
        'sanitize_callback' => 'esc_url_raw',
        'default' => ''
    ) );
    
    add_settings_field(
        'twothirds_slack_webhook_url',
        'Slack Webhook URL for Events',
        'twothirds_slack_webhook_field_callback',
        'general',
        'default'
    );
}
add_action( 'admin_init', 'twothirds_register_slack_settings' );

function twothirds_slack_webhook_field_callback() {
    $url = get_option( 'twothirds_slack_webhook_url', '' );
    echo '<input type="url" name="twothirds_slack_webhook_url" value="' . esc_attr( $url ) . '" class="regular-text" placeholder="https://hooks.slack.com/services/..." />';
    echo '<p class="description">Newly published events in WordPress will automatically be announced to this Slack channel.</p>';
}

/**
 * Send Slack Announcement on Event Publish
 */
function twothirds_announce_event_to_slack( $new_status, $old_status, $post ) {
    if ( 'event' !== $post->post_type ) {
        return;
    }
    
    if ( 'publish' === $new_status && 'publish' !== $old_status ) {
        $date = get_post_meta( $post->ID, 'event_date', true );
        $time = get_post_meta( $post->ID, 'event_time', true );
        $location = get_post_meta( $post->ID, 'event_location', true );
        $link = get_post_meta( $post->ID, 'event_link', true );
        if ( empty( $link ) ) {
            $link = get_permalink( $post->ID );
        }
        
        $slack_webhook_url = get_option( 'twothirds_slack_webhook_url', '' );
        
        if ( ! empty( $slack_webhook_url ) && filter_var( $slack_webhook_url, FILTER_VALIDATE_URL ) ) {
            $title = $post->post_title;
            $excerpt = wp_strip_all_tags( $post->post_content );
            if ( strlen( $excerpt ) > 150 ) {
                $excerpt = substr( $excerpt, 0, 147 ) . '...';
            }
            
            $payload = array(
                'blocks' => array(
                    array(
                        'type' => 'header',
                        'text' => array(
                            'type' => 'plain_text',
                            'text' => '📢 New Two-Thirds Event Published!',
                            'emoji' => true
                        )
                    ),
                    array(
                        'type' => 'section',
                        'text' => array(
                            'type' => 'mrkdwn',
                            'text' => "*Title:* {$title}\n*Date & Time:* " . ( $date ? $date : 'TBD' ) . " | " . ( $time ? $time : 'TBD' ) . "\n*Location:* " . ( $location ? $location : 'TBD' )
                        )
                    ),
                    array(
                        'type' => 'section',
                        'text' => array(
                            'type' => 'mrkdwn',
                            'text' => $excerpt ? $excerpt : '_No description provided._'
                        )
                    ),
                    array(
                        'type' => 'actions',
                        'elements' => array(
                            array(
                                'type' => 'button',
                                'text' => array(
                                    'type' => 'plain_text',
                                    'text' => 'View / RSVP',
                                    'emoji' => true
                                ),
                                'url' => $link,
                                'action_id' => 'button-action'
                            )
                        )
                    )
                )
            );
            
            wp_remote_post( $slack_webhook_url, array(
                'headers'     => array( 'Content-Type' => 'application/json' ),
                'body'        => wp_json_encode( $payload ),
                'method'      => 'POST',
                'data_format' => 'body'
            ) );
        }
    }
}
add_action( 'transition_post_status', 'twothirds_announce_event_to_slack', 10, 3 );

/**
 * Automatically insert default events once on initial setup
 */
function twothirds_insert_default_events() {
    if ( '1' === get_option( 'twothirds_default_events_seeded', '0' ) ) {
        return;
    }

    if ( twothirds_count_all_posts( 'event' ) > 0 ) {
        update_option( 'twothirds_default_events_seeded', '1' );
        return;
    }

    $default_events = array(
        array(
            'title'        => 'Coastal Mangrove Planting & Conservation',
            'date'         => 'July 24, 2026',
            'time'         => '07:30 AM - 11:30 AM',
            'location'     => 'Perumathura Estuary, Trivandrum',
            'description'  => 'Join hands with local traditional fisherfolk to plant mangrove saplings along the estuary, helping rebuild coastal defense lines and support local marine nurseries.',
            'link'         => ''
        ),
        array(
            'title'        => 'Penma Solar Dry-Fish Value Addition Workshop',
            'date'         => 'August 12, 2026',
            'time'         => '10:00 AM - 02:00 PM',
            'location'     => 'Women Cooperative Center, Ward 5',
            'description'  => 'A shepherded training and demonstration workshop led by the Penma SHG on solar drying tech, packaging standards, and direct cooperative market links.',
            'link'         => ''
        ),
        array(
            'title'        => 'Educare Center Evening Tutor Interactive Session',
            'date'         => 'September 05, 2026',
            'time'         => '04:30 PM - 06:30 PM',
            'location'     => 'Supplementary Study Center, Perumathura',
            'description'  => 'Interactive session bringing together teachers, parent representatives, and volunteers to align curricula with school boards and celebrate reading accomplishments.',
            'link'         => ''
        )
    );

    foreach ( $default_events as $event ) {
        $post_id = wp_insert_post( array(
            'post_title'   => $event['title'],
            'post_content' => $event['description'],
            'post_status'  => 'publish',
            'post_type'    => 'event'
        ) );

        if ( $post_id && ! is_wp_error( $post_id ) ) {
            update_post_meta( $post_id, 'event_date', $event['date'] );
            update_post_meta( $post_id, 'event_time', $event['time'] );
            update_post_meta( $post_id, 'event_location', $event['location'] );
            update_post_meta( $post_id, 'event_link', $event['link'] );
        }
    }

    update_option( 'twothirds_default_events_seeded', '1' );
}
add_action( 'init', 'twothirds_insert_default_events', 30 );

/**
 * Rename default "Posts" CPT to "Field Notes"
 */
function twothirds_rename_posts_to_field_notes() {
    global $menu;
    global $submenu;
    $menu[5][0] = 'Field Notes'; // Rename "Posts" to "Field Notes" in sidebar
    if ( isset( $submenu['edit.php'] ) ) {
        $submenu['edit.php'][5][0]  = 'All Field Notes';
        $submenu['edit.php'][10][0] = 'Add New';
    }
}
add_action( 'admin_menu', 'twothirds_rename_posts_to_field_notes' );

function twothirds_change_post_object_labels() {
    global $wp_post_types;
    if ( isset( $wp_post_types['post'] ) ) {
        $labels = &$wp_post_types['post']->labels;
        $labels->name               = 'Field Notes';
        $labels->singular_name      = 'Field Note';
        $labels->add_new            = 'Add New';
        $labels->add_new_item       = 'Add New Field Note';
        $labels->edit_item          = 'Edit Field Note';
        $labels->new_item           = 'New Field Note';
        $labels->view_item          = 'View Field Note';
        $labels->search_items       = 'Search Field Notes';
        $labels->not_found          = 'No field notes found';
        $labels->not_found_in_trash = 'No field notes found in Trash';
        $labels->all_items          = 'All Field Notes';
        $labels->menu_name          = 'Field Notes';
        $labels->name_admin_bar     = 'Field Note';
    }
}
add_action( 'init', 'twothirds_change_post_object_labels' );

/**
 * Set Permalink structure prefix to /field-notes/%postname%/
 */
function twothirds_set_blog_permalink_structure() {
    if ( get_option( 'permalink_structure' ) !== '/field-notes/%postname%/' ) {
        update_option( 'permalink_structure', '/field-notes/%postname%/' );
    }
    flush_rewrite_rules();
}
add_action( 'after_switch_theme', 'twothirds_set_blog_permalink_structure' );

/**
 * Register Impact Stories Custom Post Type
 */
function twothirds_register_impact_stories_cpt() {
    $labels = array(
        'name'               => _x( 'Impact Stories', 'post type general name' ),
        'singular_name'      => _x( 'Impact Story', 'post type singular name' ),
        'menu_name'          => _x( 'Impact Stories', 'admin menu' ),
        'name_admin_bar'     => _x( 'Impact Story', 'add new on admin bar' ),
        'add_new'            => _x( 'Add New', 'impact_story' ),
        'add_new_item'       => __( 'Add New Impact Story' ),
        'new_item'           => __( 'New Impact Story' ),
        'edit_item'          => __( 'Edit Impact Story' ),
        'view_item'          => __( 'View Impact Story' ),
        'all_items'          => __( 'All Impact Stories' ),
        'search_items'       => __( 'Search Impact Stories' ),
        'not_found'          => __( 'No impact stories found.' ),
        'not_found_in_trash' => __( 'No impact stories found in Trash.' )
    );

    $args = array(
        'labels'             => $labels,
        'public'             => true,
        'publicly_queryable' => false,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array( 'slug' => 'impact-story' ),
        'capability_type'    => 'post',
        'has_archive'        => false,
        'hierarchical'       => false,
        'menu_position'      => 28,
        'menu_icon'          => 'dashicons-format-quote',
        'supports'           => array( 'title', 'editor', 'thumbnail', 'custom-fields' )
    );

    register_post_type( 'impact_story', $args );
}
add_action( 'init', 'twothirds_register_impact_stories_cpt' );

/**
 * Add Meta Box for Impact Story Details (Testimonials, designation, initials)
 */
function twothirds_post_details_meta_boxes() {
    add_meta_box(
        'post_details',
        __( 'Impact Story Details / Metadata' ),
        'twothirds_post_details_meta_box_callback',
        'impact_story', // Target impact stories instead of post
        'normal',
        'high'
    );
}
add_action( 'add_meta_boxes', 'twothirds_post_details_meta_boxes' );

function twothirds_post_details_meta_box_callback( $post ) {
    wp_nonce_field( 'twothirds_save_post_details_meta', 'twothirds_post_details_meta_nonce' );

    $quote = get_post_meta( $post->ID, 'impact_quote', true );
    $role = get_post_meta( $post->ID, 'author_role', true );
    $initials = get_post_meta( $post->ID, 'avatar_initials', true );

    echo '<table class="form-table">';
    echo '<tr>';
    echo '<th><label for="impact_quote">' . __( 'Highlight Quote' ) . '</label></th>';
    echo '<td><textarea id="impact_quote" name="impact_quote" rows="3" style="width: 100%;" placeholder="e.g. Understanding the shore means listening to those who live by its tides.">' . esc_textarea( $quote ) . '</textarea>';
    echo '<p class="description">Will display as a highlighted quote block or preview text in cards.</p></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="author_role">' . __( 'Author Role / Designation' ) . '</label></th>';
    echo '<td><input type="text" id="author_role" name="author_role" value="' . esc_attr( $role ) . '" class="regular-text" placeholder="e.g. Gram Fellow" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="avatar_initials">' . __( 'Author Initials' ) . '</label></th>';
    echo '<td><input type="text" id="avatar_initials" name="avatar_initials" value="' . esc_attr( $initials ) . '" class="small-text" maxlength="3" placeholder="e.g. AS" />';
    echo '<p class="description">Initials badge shown on hover or header profiles.</p></td>';
    echo '</tr>';
    echo '</table>';
}

function twothirds_save_post_details_meta( $post_id ) {
    if ( ! isset( $_POST['twothirds_post_details_meta_nonce'] ) || ! wp_verify_nonce( $_POST['twothirds_post_details_meta_nonce'], 'twothirds_save_post_details_meta' ) ) {
        return;
    }

    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
        return;
    }

    if ( ! current_user_can( 'edit_post', $post_id ) ) {
        return;
    }

    if ( isset( $_POST['impact_quote'] ) ) {
        update_post_meta( $post_id, 'impact_quote', sanitize_textarea_field( $_POST['impact_quote'] ) );
    }
    if ( isset( $_POST['author_role'] ) ) {
        update_post_meta( $post_id, 'author_role', sanitize_text_field( $_POST['author_role'] ) );
    }
    if ( isset( $_POST['avatar_initials'] ) ) {
        update_post_meta( $post_id, 'avatar_initials', sanitize_text_field( $_POST['avatar_initials'] ) );
    }
}
add_action( 'save_post', 'twothirds_save_post_details_meta' );

/**
 * Helper to safely get or create a category (available on both admin and front-end requests)
 */
function twothirds_get_or_create_category( $name ) {
    $term = get_term_by( 'name', $name, 'category' );
    if ( $term ) {
        return $term->term_id;
    }
    
    $inserted = wp_insert_term( $name, 'category' );
    if ( ! is_wp_error( $inserted ) && isset( $inserted['term_id'] ) ) {
        return $inserted['term_id'];
    }
    
    return 0;
}

/**
 * Automatically insert default blog posts & impact stories once on initial setup
 */
function twothirds_insert_default_posts() {
    $fn_seeded      = ( '1' === get_option( 'twothirds_default_field_notes_seeded', '0' ) );
    $stories_seeded = ( '1' === get_option( 'twothirds_default_impact_stories_seeded', '0' ) );

    if ( $fn_seeded && $stories_seeded ) {
        return;
    }

    // 1. Insert Lukman's Field Note once ('post' post type)
    if ( ! $fn_seeded ) {
        $field_diaries_cat = twothirds_get_or_create_category( 'Field Diaries' );

        $field_note = array(
            'title'        => "Perumathura Days: A Gram Fellow's Exploration of a Coastal Village in Kerala",
            'name'         => 'perumathura-days',
            'excerpt'      => "IIT Gandhinagar Gram Fellow Lukman explores the peninsula of Perumathura, delving into coastal resilience, community networks, and the fisherfolk's place in the Kerala model of development.",
            'category_id'  => $field_diaries_cat,
            'content'      => "The last three weeks of 2023 marked a profoundly memorable period in my life, providing a remarkable conclusion to the year. As a Gram Fellow from IIT Gandhinagar, I had the privilege of residing in the enchanting coastal village of Perumathura, nestled in the Thiruvananthapuram district of Kerala, located 340 km away from my hometown during the winter break. While initially disheartened about missing out on spending the vacation with my family while my friends did, my time in Perumathura was so fulfilling that it mitigated the longing for my home and village. As an M.A. Society and Culture research student, I am particularly grateful for the invaluable ethnographic experience gained during this stint, made possible through the generosity of the remarkable individuals in this coastal haven. This blog recounts my journey, capturing the essence of my experiences during these weeks in Perumathura."
        );

        $fn_query = new WP_Query( array(
            'name'           => $field_note['name'],
            'post_type'      => 'post',
            'post_status'    => array( 'publish', 'pending', 'draft', 'future', 'private', 'trash' ),
            'posts_per_page' => 1
        ) );
        if ( ! $fn_query->have_posts() ) {
            wp_insert_post( array(
                'post_title'    => $field_note['title'],
                'post_name'     => $field_note['name'],
                'post_content'  => $field_note['content'],
                'post_excerpt'  => $field_note['excerpt'],
                'post_status'   => 'publish',
                'post_type'     => 'post',
                'post_category' => array( $field_note['category_id'] )
            ) );
        }
        wp_reset_postdata();
        update_option( 'twothirds_default_field_notes_seeded', '1' );
    }

    // 2. Insert Impact Stories once (CPT 'impact_story')
    if ( ! $stories_seeded ) {
        if ( 0 === twothirds_count_all_posts( 'impact_story' ) ) {
            $default_stories = array(
                array(
                    'title'           => "A New Light in the Classroom: How Educare Changed My Daughter's Future",
                    'name'            => 'fathimas-story',
                    'excerpt'         => "Fathima Beevi, a coir worker from Perumathura, speaks about the evening tuition center that helped her daughter excel in reading and arithmetic, changing her school path.",
                    'quote'           => "Before the evening study center started, my daughter struggled with reading. Now she is the first in her class, and she wants to become a teacher herself.",
                    'author_role'     => "Mother & Coir Worker",
                    'avatar_initials' => "FB",
                    'content'         => "Living in a coastal hamlet like Perumathura, work options for women are mostly limited to coir spinning or household work. Daily wages are small, and after a long day at the coir unit, it was hard for me to sit down and teach my children. We did not have proper desks, books, or tutors who could help my daughter, Amina, with her school homework. She was falling behind in school, struggling to read simple words in Malayalam and English.\n\nWhen the Two-Thirds Community Foundation opened the local evening Educare study center in our village, Amina started going every evening. The center provided shepherded support, textbooks, study materials, and enthusiastic mentors who taught in a friendly way. The change was visible in a matter of months."
                ),
                array(
                    'title'           => "Navigating Safely: How the Safety Net Project Saved My Husband at Sea",
                    'name'            => 'kunjumons-story',
                    'excerpt'         => "Traditional fisherman Kunjumon shares how the safety training and first-aid kits provided by the Safety Net Project helped his crew manage a mid-sea engine crisis.",
                    'quote'           => "When our boat engine failed 5 miles out, the first-aid training and communication protocols we learned saved our lives. We knew exactly who to call.",
                    'author_role'     => "Traditional Fisherman",
                    'avatar_initials' => "KM",
                    'content'         => "For traditional fishermen in Perumathura, going out to sea is a gamble we play every day. While modern trawlers have advanced navigation and backup systems, our small fiberglass boats rely entirely on outboard engines and local weather knowledge. When something goes wrong mid-sea, help is miles away and communication is extremely difficult.\n\nA few months ago, the Two-Thirds Safety Net Project held a marine safety workshop in our ward. They distributed emergency first-aid kits and trained us in emergency protocols: how to administer CPR, handle minor injuries, signal for help, and coordinate rescue using simple mobile communication links."
                ),
                array(
                    'title'           => "From Housewife to Cooperative Leader: The Penma Empowerment Journey",
                    'name'            => 'shajithas-story',
                    'excerpt'         => "Shajitha explains the journey of Penma Self-Help Group, which enabled coastal women to build their own local dry-fish value-addition brand.",
                    'quote'           => "We never had our own savings. Today, through our value-addition center, 25 of us are financially independent and managing our own dry-fish brand.",
                    'author_role'     => "President, Penma SHG",
                    'avatar_initials' => "SJ",
                    'content'         => "For generations, the women of Perumathura have been dependent on whatever income their husbands brought from the sea. When the catch was poor, families struggled to buy daily groceries. Coir weaving, our traditional livelihood, was declining, leaving almost no jobs for women in the village.\n\nThrough the Two-Thirds Women Empowerment initiative, we formed the Penma Self-Help Group. We began with basic savings circles and then started our own value-addition center for dry-fish production. Instead of selling the fish fresh at low market prices, we processed, dried, packaged, and branded the product ourselves."
                )
            );

            foreach ( $default_stories as $story ) {
                $post_id = wp_insert_post( array(
                    'post_title'   => $story['title'],
                    'post_name'    => $story['name'],
                    'post_content' => $story['content'],
                    'post_excerpt' => $story['excerpt'],
                    'post_status'  => 'publish',
                    'post_type'    => 'impact_story'
                ) );

                if ( $post_id && ! is_wp_error( $post_id ) ) {
                    update_post_meta( $post_id, 'impact_quote', $story['quote'] );
                    update_post_meta( $post_id, 'author_role', $story['author_role'] );
                    update_post_meta( $post_id, 'avatar_initials', $story['avatar_initials'] );
                }
            }
        }
        update_option( 'twothirds_default_impact_stories_seeded', '1' );
    }
}
add_action( 'init', 'twothirds_insert_default_posts', 40 );

/**
 * ============================================================================
 * CAMPAIGNS CPT & RAZORPAY CONFIGURATION MENU
 * ============================================================================
 */

/**
 * Register Campaigns Custom Post Type ("Campaigns" Menu)
 */
function twothirds_register_campaign_cpt() {
    $labels = array(
        'name'               => _x( 'Campaigns', 'post type general name' ),
        'singular_name'      => _x( 'Campaign', 'post type singular name' ),
        'menu_name'          => _x( 'Campaigns', 'admin menu' ),
        'name_admin_bar'     => _x( 'Campaign', 'add new on admin bar' ),
        'add_new'            => _x( 'Add New Campaign', 'campaign' ),
        'add_new_item'       => __( 'Add New Campaign' ),
        'new_item'           => __( 'New Campaign' ),
        'edit_item'          => __( 'Edit Campaign' ),
        'view_item'          => __( 'View Campaign' ),
        'all_items'          => __( 'All Campaigns' ),
        'search_items'       => __( 'Search Campaigns' ),
        'not_found'          => __( 'No campaigns found.' ),
        'not_found_in_trash' => __( 'No campaigns found in Trash.' )
    );

    $args = array(
        'labels'             => $labels,
        'public'             => true,
        'publicly_queryable' => false,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array( 'slug' => 'campaign' ),
        'capability_type'    => 'post',
        'has_archive'        => false,
        'hierarchical'       => false,
        'menu_position'      => 29,
        'menu_icon'          => 'dashicons-megaphone',
        'supports'           => array( 'title', 'editor', 'excerpt', 'thumbnail', 'page-attributes', 'custom-fields' )
    );

    register_post_type( 'campaign', $args );
}
add_action( 'init', 'twothirds_register_campaign_cpt' );

/**
 * Add Meta Box for Campaign Funding & Razorpay Payment Button Settings
 */
function twothirds_campaign_meta_boxes() {
    add_meta_box(
        'campaign_razorpay_details',
        __( 'Campaign Goal & Razorpay Configuration' ),
        'twothirds_campaign_meta_box_callback',
        'campaign',
        'normal',
        'high'
    );
}
add_action( 'add_meta_boxes', 'twothirds_campaign_meta_boxes' );

function twothirds_campaign_meta_box_callback( $post ) {
    wp_nonce_field( 'twothirds_save_campaign_meta', 'twothirds_campaign_meta_nonce' );

    $button_id      = get_post_meta( $post->ID, 'campaign_razorpay_button_id', true );
    $razorpay_url   = get_post_meta( $post->ID, 'campaign_razorpay_url', true );
    $target_amount  = get_post_meta( $post->ID, 'campaign_target_amount', true );
    $raised_amount  = get_post_meta( $post->ID, 'campaign_raised_amount', true );
    $donor_count    = get_post_meta( $post->ID, 'campaign_donor_count', true );
    $category       = get_post_meta( $post->ID, 'campaign_category', true );
    $timeline       = get_post_meta( $post->ID, 'campaign_timeline', true );
    $status         = get_post_meta( $post->ID, 'campaign_status', true );
    $is_featured    = get_post_meta( $post->ID, 'campaign_featured', true );
    $is_80g_raw     = get_post_meta( $post->ID, 'campaign_is_80g', true );
    $is_80g         = ( '' === $is_80g_raw ) ? '1' : $is_80g_raw;
    $impact_items   = get_post_meta( $post->ID, 'campaign_impact_items', true );

    $default_btn = get_option( 'twothirds_razorpay_default_button_id', '' );
    $categories  = array( 'Education', 'Youth & Livelihood', 'Environment', "Women's Empowerment", 'Health & Relief', 'Community Space' );
    $statuses    = array(
        'active'    => 'Active',
        'urgent'    => 'Urgent Priority',
        'upcoming'  => 'Upcoming',
        'completed' => 'Goal Reached / Completed',
    );

    echo '<table class="form-table">';

    echo '<tr>';
    echo '<th><label for="campaign_razorpay_button_id">' . esc_html__( 'Razorpay Payment Button ID' ) . '</label></th>';
    echo '<td><input type="text" id="campaign_razorpay_button_id" name="campaign_razorpay_button_id" value="' . esc_attr( $button_id ) . '" class="regular-text code" placeholder="e.g. pl_XXXXXXXXXXXXXX" />';
    echo '<p class="description">' . esc_html__( 'Paste the Payment Button ID (starts with pl_) from your Razorpay Dashboard (Donations template). Leave blank to fall back to the global Default Payment Button ID in Campaigns → Razorpay Settings' ) . ( $default_btn ? ' (currently: <code>' . esc_html( $default_btn ) . '</code>)' : '' ) . '.</p></td>';
    echo '</tr>';

    echo '<tr>';
    echo '<th><label for="campaign_razorpay_url">' . esc_html__( 'Fallback Payment Page URL (Optional)' ) . '</label></th>';
    echo '<td><input type="url" id="campaign_razorpay_url" name="campaign_razorpay_url" value="' . esc_url( $razorpay_url ) . '" class="regular-text" placeholder="https://pages.razorpay.com/..." />';
    echo '<p class="description">' . esc_html__( 'Used only if no Payment Button ID is configured above or in Razorpay Settings.' ) . '</p></td>';
    echo '</tr>';

    echo '<tr>';
    echo '<th><label for="campaign_target_amount">' . esc_html__( 'Target Goal Amount (₹)' ) . '</label></th>';
    echo '<td><input type="number" min="0" step="1" id="campaign_target_amount" name="campaign_target_amount" value="' . esc_attr( '' !== $target_amount ? $target_amount : '500000' ) . '" class="regular-text" /></td>';
    echo '</tr>';

    echo '<tr>';
    echo '<th><label for="campaign_raised_amount">' . esc_html__( 'Amount Raised So Far (₹)' ) . '</label></th>';
    echo '<td><input type="number" min="0" step="1" id="campaign_raised_amount" name="campaign_raised_amount" value="' . esc_attr( '' !== $raised_amount ? $raised_amount : '0' ) . '" class="regular-text" />';
    echo '<p class="description">' . esc_html__( 'Edit manually anytime, or enable the Razorpay Webhook in Campaigns → Razorpay Settings to auto-increment on captured donations.' ) . '</p></td>';
    echo '</tr>';

    echo '<tr>';
    echo '<th><label for="campaign_donor_count">' . esc_html__( 'Supporters / Donors Count' ) . '</label></th>';
    echo '<td><input type="number" min="0" step="1" id="campaign_donor_count" name="campaign_donor_count" value="' . esc_attr( '' !== $donor_count ? $donor_count : '0' ) . '" class="small-text" /></td>';
    echo '</tr>';

    echo '<tr>';
    echo '<th><label for="campaign_category">' . esc_html__( 'Campaign Category' ) . '</label></th>';
    echo '<td><select id="campaign_category" name="campaign_category">';
    foreach ( $categories as $cat ) {
        echo '<option value="' . esc_attr( $cat ) . '" ' . selected( $category ? $category : 'Education', $cat, false ) . '>' . esc_html( $cat ) . '</option>';
    }
    echo '</select></td>';
    echo '</tr>';

    echo '<tr>';
    echo '<th><label for="campaign_timeline">' . esc_html__( 'Timeline / Label' ) . '</label></th>';
    echo '<td><input type="text" id="campaign_timeline" name="campaign_timeline" value="' . esc_attr( $timeline ) . '" class="regular-text" placeholder="e.g. Active • Goal 2026" /></td>';
    echo '</tr>';

    echo '<tr>';
    echo '<th><label for="campaign_status">' . esc_html__( 'Campaign Status' ) . '</label></th>';
    echo '<td><select id="campaign_status" name="campaign_status">';
    foreach ( $statuses as $key => $label ) {
        echo '<option value="' . esc_attr( $key ) . '" ' . selected( $status ? $status : 'active', $key, false ) . '>' . esc_html( $label ) . '</option>';
    }
    echo '</select></td>';
    echo '</tr>';

    echo '<tr>';
    echo '<th>' . esc_html__( 'Badges & Highlights' ) . '</th>';
    echo '<td>';
    echo '<label style="margin-right: 18px;"><input type="checkbox" name="campaign_featured" value="1" ' . checked( $is_featured, '1', false ) . ' /> ' . esc_html__( 'Featured Campaign' ) . '</label>';
    echo '<label><input type="checkbox" name="campaign_is_80g" value="1" ' . checked( $is_80g, '1', false ) . ' /> ' . esc_html__( 'Show Section 80G Tax Exempt Badge' ) . '</label>';
    echo '</td>';
    echo '</tr>';

    echo '<tr>';
    echo '<th><label for="campaign_impact_items">' . esc_html__( 'Impact Breakdown (One Per Line)' ) . '</label></th>';
    echo '<td><textarea id="campaign_impact_items" name="campaign_impact_items" rows="4" style="width: 100%;" placeholder="₹500 — Study kit &amp; workbooks for 1 student&#10;₹2,500 — STEM books for a coastal library&#10;₹10,000 — Digital learning tablet station">' . esc_textarea( $impact_items ) . '</textarea>';
    echo '<p class="description">' . esc_html__( 'Each line appears as a tangible funding milestone inside the campaign card and details modal.' ) . '</p></td>';
    echo '</tr>';

    echo '</table>';
    echo '<p class="description"><strong>Webhook Tip:</strong> To auto-track donations for this specific campaign via Razorpay Webhook, add a note in your Razorpay Payment Button with key <code>campaign_slug</code> and value <code>' . esc_html( $post->post_name ? $post->post_name : sanitize_title( $post->post_title ) ) . '</code> (or ensure its Payment Button ID matches above).</p>';
}

function twothirds_save_campaign_meta( $post_id ) {
    if ( ! isset( $_POST['twothirds_campaign_meta_nonce'] ) || ! wp_verify_nonce( $_POST['twothirds_campaign_meta_nonce'], 'twothirds_save_campaign_meta' ) ) {
        return;
    }

    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
        return;
    }

    if ( 'campaign' !== get_post_type( $post_id ) ) {
        return;
    }

    if ( ! current_user_can( 'edit_post', $post_id ) ) {
        return;
    }

    if ( isset( $_POST['campaign_razorpay_button_id'] ) ) {
        update_post_meta( $post_id, 'campaign_razorpay_button_id', sanitize_text_field( wp_unslash( $_POST['campaign_razorpay_button_id'] ) ) );
    }
    if ( isset( $_POST['campaign_razorpay_url'] ) ) {
        update_post_meta( $post_id, 'campaign_razorpay_url', esc_url_raw( wp_unslash( $_POST['campaign_razorpay_url'] ) ) );
    }
    if ( isset( $_POST['campaign_target_amount'] ) ) {
        update_post_meta( $post_id, 'campaign_target_amount', absint( $_POST['campaign_target_amount'] ) );
    }
    if ( isset( $_POST['campaign_raised_amount'] ) ) {
        update_post_meta( $post_id, 'campaign_raised_amount', absint( $_POST['campaign_raised_amount'] ) );
    }
    if ( isset( $_POST['campaign_donor_count'] ) ) {
        update_post_meta( $post_id, 'campaign_donor_count', absint( $_POST['campaign_donor_count'] ) );
    }
    if ( isset( $_POST['campaign_category'] ) ) {
        update_post_meta( $post_id, 'campaign_category', sanitize_text_field( wp_unslash( $_POST['campaign_category'] ) ) );
    }
    if ( isset( $_POST['campaign_timeline'] ) ) {
        update_post_meta( $post_id, 'campaign_timeline', sanitize_text_field( wp_unslash( $_POST['campaign_timeline'] ) ) );
    }
    if ( isset( $_POST['campaign_status'] ) ) {
        $allowed_statuses = array( 'active', 'urgent', 'upcoming', 'completed' );
        $status           = sanitize_text_field( wp_unslash( $_POST['campaign_status'] ) );
        update_post_meta( $post_id, 'campaign_status', in_array( $status, $allowed_statuses, true ) ? $status : 'active' );
    }

    update_post_meta( $post_id, 'campaign_featured', isset( $_POST['campaign_featured'] ) ? '1' : '0' );
    update_post_meta( $post_id, 'campaign_is_80g', isset( $_POST['campaign_is_80g'] ) ? '1' : '0' );

    if ( isset( $_POST['campaign_impact_items'] ) ) {
        update_post_meta( $post_id, 'campaign_impact_items', sanitize_textarea_field( wp_unslash( $_POST['campaign_impact_items'] ) ) );
    }
}
add_action( 'save_post', 'twothirds_save_campaign_meta' );

/**
 * Custom Admin Columns in Campaigns -> All Campaigns
 */
function twothirds_campaign_admin_columns( $columns ) {
    $new_columns = array();
    foreach ( $columns as $key => $label ) {
        $new_columns[ $key ] = $label;
        if ( 'title' === $key ) {
            $new_columns['campaign_category']  = __( 'Category' );
            $new_columns['campaign_progress']  = __( 'Raised / Goal (₹)' );
            $new_columns['campaign_button_id'] = __( 'Razorpay Button ID' );
            $new_columns['campaign_status']    = __( 'Status' );
        }
    }
    return $new_columns;
}
add_filter( 'manage_campaign_posts_columns', 'twothirds_campaign_admin_columns' );

function twothirds_campaign_admin_column_content( $column, $post_id ) {
    if ( 'campaign_category' === $column ) {
        echo esc_html( get_post_meta( $post_id, 'campaign_category', true ) ?: 'Education' );
    } elseif ( 'campaign_progress' === $column ) {
        $raised = intval( get_post_meta( $post_id, 'campaign_raised_amount', true ) );
        $target = intval( get_post_meta( $post_id, 'campaign_target_amount', true ) );
        $pct    = $target > 0 ? min( 100, round( ( $raised / $target ) * 100 ) ) : 0;
        echo '<strong>₹' . esc_html( number_format( $raised ) ) . '</strong> / ₹' . esc_html( number_format( $target ) ) . ' <span style="color:#666;">(' . esc_html( $pct ) . '%)</span>';
    } elseif ( 'campaign_button_id' === $column ) {
        $btn = get_post_meta( $post_id, 'campaign_razorpay_button_id', true );
        if ( $btn ) {
            echo '<code>' . esc_html( $btn ) . '</code>';
        } else {
            $default_btn = get_option( 'twothirds_razorpay_default_button_id', '' );
            echo $default_btn ? '<span style="color:#2271b1;">Default: <code>' . esc_html( $default_btn ) . '</code></span>' : '<span style="color:#999;">Not configured</span>';
        }
    } elseif ( 'campaign_status' === $column ) {
        $status = get_post_meta( $post_id, 'campaign_status', true ) ?: 'active';
        echo esc_html( ucfirst( $status ) );
    }
}
add_action( 'manage_campaign_posts_custom_column', 'twothirds_campaign_admin_column_content', 10, 2 );

/**
 * Add Submenu Page: Campaigns -> Razorpay Settings
 */
function twothirds_register_razorpay_submenu() {
    add_submenu_page(
        'edit.php?post_type=campaign',
        __( 'Razorpay & Campaign Settings' ),
        __( 'Razorpay Settings' ),
        'manage_options',
        'twothirds-razorpay-settings',
        'twothirds_razorpay_settings_page_html'
    );
}
add_action( 'admin_menu', 'twothirds_register_razorpay_submenu' );

/**
 * Preserve secret options if submitted blank (unless explicit clear checkbox is checked)
 */
function twothirds_sanitize_key_secret( $new_value ) {
    if ( isset( $_POST['twothirds_clear_razorpay_key_secret'] ) ) {
        return '';
    }
    $trimmed = trim( sanitize_text_field( (string) $new_value ) );
    if ( '' === $trimmed ) {
        return get_option( 'twothirds_razorpay_key_secret', '' );
    }
    return $trimmed;
}

function twothirds_sanitize_webhook_secret( $new_value ) {
    if ( isset( $_POST['twothirds_clear_razorpay_webhook_secret'] ) ) {
        return '';
    }
    $trimmed = trim( sanitize_text_field( (string) $new_value ) );
    if ( '' === $trimmed ) {
        return get_option( 'twothirds_razorpay_webhook_secret', '' );
    }
    return $trimmed;
}

function twothirds_sanitize_checkbox( $value ) {
    return ! empty( $value ) ? '1' : '0';
}

function twothirds_sanitize_razorpay_mode( $value ) {
    return ( 'live' === $value ) ? 'live' : 'test';
}

/**
 * Register Settings API fields for Campaigns -> Razorpay Settings
 */
function twothirds_register_razorpay_settings() {
    register_setting( 'twothirds_razorpay_options_group', 'twothirds_crowdfunding_enabled', array(
        'type'              => 'string',
        'sanitize_callback' => 'twothirds_sanitize_checkbox',
        'default'           => '1',
    ) );
    register_setting( 'twothirds_razorpay_options_group', 'twothirds_razorpay_mode', array(
        'type'              => 'string',
        'sanitize_callback' => 'twothirds_sanitize_razorpay_mode',
        'default'           => 'test',
    ) );
    register_setting( 'twothirds_razorpay_options_group', 'twothirds_razorpay_key_id', array(
        'type'              => 'string',
        'sanitize_callback' => 'sanitize_text_field',
        'default'           => '',
    ) );
    register_setting( 'twothirds_razorpay_options_group', 'twothirds_razorpay_key_secret', array(
        'type'              => 'string',
        'sanitize_callback' => 'twothirds_sanitize_key_secret',
        'default'           => '',
    ) );
    register_setting( 'twothirds_razorpay_options_group', 'twothirds_razorpay_default_button_id', array(
        'type'              => 'string',
        'sanitize_callback' => 'sanitize_text_field',
        'default'           => '',
    ) );
    register_setting( 'twothirds_razorpay_options_group', 'twothirds_razorpay_webhook_secret', array(
        'type'              => 'string',
        'sanitize_callback' => 'twothirds_sanitize_webhook_secret',
        'default'           => '',
    ) );
    register_setting( 'twothirds_razorpay_options_group', 'twothirds_crowdfunding_badge', array(
        'type'              => 'string',
        'sanitize_callback' => 'sanitize_text_field',
        'default'           => 'Active Campaigns',
    ) );
    register_setting( 'twothirds_razorpay_options_group', 'twothirds_crowdfunding_title', array(
        'type'              => 'string',
        'sanitize_callback' => 'sanitize_text_field',
        'default'           => 'Fuel Grassroots Coastal Change',
    ) );
    register_setting( 'twothirds_razorpay_options_group', 'twothirds_crowdfunding_subtitle', array(
        'type'              => 'string',
        'sanitize_callback' => 'sanitize_textarea_field',
        'default'           => 'Support verified coastal initiatives in Perumathura directly through Razorpay. Eligible donations qualify for Section 80G tax exemption.',
    ) );

    add_settings_section(
        'twothirds_razorpay_credentials_section',
        __( 'Razorpay Credentials & Payment Button Defaults' ),
        function () {
            echo '<p>' . esc_html__( 'Configure your Razorpay account credentials and default Donations Payment Button ID. Secret keys are stored securely in WordPress options and never exposed to the browser.' ) . '</p>';
        },
        'twothirds-razorpay-settings'
    );

    add_settings_field( 'twothirds_razorpay_mode', __( 'Environment Mode' ), 'twothirds_field_razorpay_mode', 'twothirds-razorpay-settings', 'twothirds_razorpay_credentials_section' );
    add_settings_field( 'twothirds_razorpay_key_id', __( 'Razorpay Key ID' ), 'twothirds_field_razorpay_key_id', 'twothirds-razorpay-settings', 'twothirds_razorpay_credentials_section' );
    add_settings_field( 'twothirds_razorpay_key_secret', __( 'Razorpay Key Secret' ), 'twothirds_field_razorpay_key_secret', 'twothirds-razorpay-settings', 'twothirds_razorpay_credentials_section' );
    add_settings_field( 'twothirds_razorpay_default_button_id', __( 'Default Payment Button ID' ), 'twothirds_field_razorpay_default_button_id', 'twothirds-razorpay-settings', 'twothirds_razorpay_credentials_section' );
    add_settings_field( 'twothirds_razorpay_webhook_secret', __( 'Razorpay Webhook Secret' ), 'twothirds_field_razorpay_webhook_secret', 'twothirds-razorpay-settings', 'twothirds_razorpay_credentials_section' );

    add_settings_section(
        'twothirds_crowdfunding_display_section',
        __( 'Campaigns Banner & Page Display' ),
        function () {
            echo '<p>' . esc_html__( 'Control the homepage campaigns spotlight and the dedicated Campaigns page header. Individual campaigns are managed under Campaigns → All Campaigns.' ) . '</p>';
        },
        'twothirds-razorpay-settings'
    );

    add_settings_field( 'twothirds_crowdfunding_enabled', __( 'Show Section on Main Page' ), 'twothirds_field_crowdfunding_enabled', 'twothirds-razorpay-settings', 'twothirds_crowdfunding_display_section' );
    add_settings_field( 'twothirds_crowdfunding_badge', __( 'Section Eyebrow Badge' ), 'twothirds_field_crowdfunding_badge', 'twothirds-razorpay-settings', 'twothirds_crowdfunding_display_section' );
    add_settings_field( 'twothirds_crowdfunding_title', __( 'Section Heading' ), 'twothirds_field_crowdfunding_title', 'twothirds-razorpay-settings', 'twothirds_crowdfunding_display_section' );
    add_settings_field( 'twothirds_crowdfunding_subtitle', __( 'Section Subtitle' ), 'twothirds_field_crowdfunding_subtitle', 'twothirds-razorpay-settings', 'twothirds_crowdfunding_display_section' );
}
add_action( 'admin_init', 'twothirds_register_razorpay_settings' );

function twothirds_field_razorpay_mode() {
    $mode = get_option( 'twothirds_razorpay_mode', 'test' );
    echo '<select name="twothirds_razorpay_mode">';
    echo '<option value="test" ' . selected( $mode, 'test', false ) . '>' . esc_html__( 'Test Mode (rzp_test_)' ) . '</option>';
    echo '<option value="live" ' . selected( $mode, 'live', false ) . '>' . esc_html__( 'Live Mode (rzp_live_)' ) . '</option>';
    echo '</select>';
}

function twothirds_field_razorpay_key_id() {
    $val = get_option( 'twothirds_razorpay_key_id', '' );
    echo '<input type="text" name="twothirds_razorpay_key_id" value="' . esc_attr( $val ) . '" class="regular-text code" placeholder="rzp_live_xxxxxxxxxxxxxx" />';
    echo '<p class="description">' . esc_html__( 'Your Razorpay API Key ID from Settings → API Keys in the Razorpay Dashboard.' ) . '</p>';
}

function twothirds_field_razorpay_key_secret() {
    $saved = get_option( 'twothirds_razorpay_key_secret', '' );
    echo '<input type="password" name="twothirds_razorpay_key_secret" value="" class="regular-text code" autocomplete="new-password" placeholder="' . ( $saved ? esc_attr__( 'Saved (leave blank to keep existing)' ) : esc_attr__( 'Enter Razorpay Key Secret' ) ) . '" />';
    if ( $saved ) {
        echo ' <label style="margin-left:8px;"><input type="checkbox" name="twothirds_clear_razorpay_key_secret" value="1" /> ' . esc_html__( 'Clear saved secret' ) . '</label>';
    }
    echo '<p class="description">' . esc_html__( 'Stored securely server-side only; never sent to the frontend.' ) . '</p>';
}

function twothirds_field_razorpay_default_button_id() {
    $val = get_option( 'twothirds_razorpay_default_button_id', '' );
    echo '<input type="text" name="twothirds_razorpay_default_button_id" value="' . esc_attr( $val ) . '" class="regular-text code" placeholder="pl_XXXXXXXXXXXXXX" />';
    echo '<p class="description">' . esc_html__( 'Global fallback Razorpay Payment Button ID used by any campaign that does not specify its own per-campaign Button ID.' ) . '</p>';
}

function twothirds_field_razorpay_webhook_secret() {
    $saved = get_option( 'twothirds_razorpay_webhook_secret', '' );
    echo '<input type="password" name="twothirds_razorpay_webhook_secret" value="" class="regular-text code" autocomplete="new-password" placeholder="' . ( $saved ? esc_attr__( 'Saved (leave blank to keep existing)' ) : esc_attr__( 'Enter Razorpay Webhook Secret' ) ) . '" />';
    if ( $saved ) {
        echo ' <label style="margin-left:8px;"><input type="checkbox" name="twothirds_clear_razorpay_webhook_secret" value="1" /> ' . esc_html__( 'Clear saved secret' ) . '</label>';
    }
    echo '<p class="description">' . esc_html__( 'Optional. Used to verify incoming Razorpay payment.captured webhooks so campaign raised amounts auto-update.' ) . '</p>';
}

function twothirds_field_crowdfunding_enabled() {
    $enabled = get_option( 'twothirds_crowdfunding_enabled', '1' );
    echo '<label><input type="checkbox" name="twothirds_crowdfunding_enabled" value="1" ' . checked( $enabled, '1', false ) . ' /> ' . esc_html__( 'Display the Active Campaigns section on the main page' ) . '</label>';
}

function twothirds_field_crowdfunding_badge() {
    $val = get_option( 'twothirds_crowdfunding_badge', 'Active Campaigns' );
    if ( 'Community Crowdfunding' === $val ) {
        $val = 'Active Campaigns';
    }
    echo '<input type="text" name="twothirds_crowdfunding_badge" value="' . esc_attr( $val ) . '" class="regular-text" />';
}

function twothirds_field_crowdfunding_title() {
    $val = get_option( 'twothirds_crowdfunding_title', 'Fuel Grassroots Coastal Change' );
    echo '<input type="text" name="twothirds_crowdfunding_title" value="' . esc_attr( $val ) . '" class="regular-text" />';
}

function twothirds_field_crowdfunding_subtitle() {
    $val = get_option( 'twothirds_crowdfunding_subtitle', 'Support verified coastal initiatives in Perumathura directly through Razorpay. Eligible donations qualify for Section 80G tax exemption.' );
    echo '<textarea name="twothirds_crowdfunding_subtitle" rows="3" class="large-text">' . esc_textarea( $val ) . '</textarea>';
}

/**
 * Render the Campaigns -> Razorpay Settings Admin Page
 */
function twothirds_razorpay_settings_page_html() {
    if ( ! current_user_can( 'manage_options' ) ) {
        return;
    }

    $mode          = get_option( 'twothirds_razorpay_mode', 'test' );
    $key_id        = get_option( 'twothirds_razorpay_key_id', '' );
    $key_secret    = get_option( 'twothirds_razorpay_key_secret', '' );
    $default_btn   = get_option( 'twothirds_razorpay_default_button_id', '' );
    $webhook_sec   = get_option( 'twothirds_razorpay_webhook_secret', '' );
    $webhook_url   = rest_url( 'twothirds/v1/razorpay-webhook' );
    $add_new_url   = admin_url( 'post-new.php?post_type=campaign' );
    $all_camps_url = admin_url( 'edit.php?post_type=campaign' );
    ?>
    <div class="wrap">
        <h1><?php echo esc_html__( 'Razorpay & Campaign Settings' ); ?></h1>
        <?php settings_errors(); ?>

        <div style="background:#fff;border:1px solid #ccd0d4;border-left:4px solid #003B5C;padding:16px 20px;margin:16px 0;max-width:960px;">
            <h2 style="margin-top:0;"><?php echo esc_html__( 'Integration Status' ); ?></h2>
            <p>
                <strong><?php echo esc_html__( 'Mode:' ); ?></strong>
                <span style="display:inline-block;padding:2px 8px;border-radius:4px;font-weight:600;background:<?php echo 'live' === $mode ? '#d1fae5;color:#065f46;' : '#fef3c7;color:#92400e;'; ?>">
                    <?php echo 'live' === $mode ? esc_html__( 'LIVE' ) : esc_html__( 'TEST' ); ?>
                </span>
                &nbsp;&nbsp;|&nbsp;&nbsp;
                <strong><?php echo esc_html__( 'Key ID:' ); ?></strong> <?php echo $key_id ? '<code>' . esc_html( $key_id ) . '</code>' : '<span style="color:#b32d2e;">Not set</span>'; ?>
                &nbsp;&nbsp;|&nbsp;&nbsp;
                <strong><?php echo esc_html__( 'Key Secret:' ); ?></strong> <?php echo $key_secret ? '<span style="color:#00a32a;">Saved</span>' : '<span style="color:#646970;">Not set</span>'; ?>
                &nbsp;&nbsp;|&nbsp;&nbsp;
                <strong><?php echo esc_html__( 'Default Button ID:' ); ?></strong> <?php echo $default_btn ? '<code>' . esc_html( $default_btn ) . '</code>' : '<span style="color:#646970;">Per-campaign only</span>'; ?>
            </p>
            <p style="margin-bottom:0;">
                <a href="<?php echo esc_url( $all_camps_url ); ?>" class="button button-secondary"><?php echo esc_html__( 'Manage Campaigns' ); ?></a>
                <a href="<?php echo esc_url( $add_new_url ); ?>" class="button button-primary" style="margin-left:6px;"><?php echo esc_html__( '+ Add New Campaign' ); ?></a>
            </p>
        </div>

        <form action="options.php" method="post" style="max-width:960px;">
            <?php
            settings_fields( 'twothirds_razorpay_options_group' );
            do_settings_sections( 'twothirds-razorpay-settings' );
            submit_button( __( 'Save Razorpay Settings' ) );
            ?>
        </form>

        <div style="background:#fff;border:1px solid #ccd0d4;padding:18px 22px;margin-top:24px;max-width:960px;">
            <h2 style="margin-top:0;"><?php echo esc_html__( 'How to Set Up Razorpay Payment Buttons & Live Progress Sync' ); ?></h2>
            <ol style="line-height:1.7;">
                <li><?php echo esc_html__( 'In your Razorpay Dashboard, open Payment Products → Payment Button → Create Payment Button (choose "Donations" template and enable 80G Receipts with PAN & Address fields).' ); ?></li>
                <li><?php echo esc_html__( 'Copy the Payment Button ID (starts with pl_...) and paste it into the "Default Payment Button ID" field above, or paste a unique Button ID on each campaign under Campaigns → All Campaigns.' ); ?></li>
                <li><?php echo esc_html__( 'To add a new campaign anytime, go to Campaigns → Add New Campaign, set its Title, Description, Featured Image, Goal Amount, and Razorpay Button ID, and click Publish.' ); ?></li>
                <li>
                    <?php echo esc_html__( '(Optional) For automatic live goal progress updates when donations succeed, add this Webhook URL in Razorpay Settings → Webhooks and subscribe to payment.captured:' ); ?>
                    <br /><code style="display:inline-block;margin-top:6px;padding:6px 10px;background:#f6f7f7;"><?php echo esc_html( $webhook_url ); ?></code>
                    <?php if ( ! $webhook_sec ) : ?>
                        <br /><span style="color:#646970;font-size:12px;"><?php echo esc_html__( 'Remember to paste the matching Razorpay Webhook Secret above so incoming webhooks pass signature verification.' ); ?></span>
                    <?php endif; ?>
                </li>
            </ol>
        </div>
    </div>
    <?php
}

/**
 * REST Webhook Endpoint for Razorpay payment.captured Events
 * URL: /wp-json/twothirds/v1/razorpay-webhook
 */
function twothirds_register_razorpay_webhook_route() {
    register_rest_route( 'twothirds/v1', '/razorpay-webhook', array(
        'methods'             => 'POST',
        'callback'            => 'twothirds_handle_razorpay_webhook',
        'permission_callback' => '__return_true',
    ) );
}
add_action( 'rest_api_init', 'twothirds_register_razorpay_webhook_route' );

function twothirds_handle_razorpay_webhook( WP_REST_Request $request ) {
    $webhook_secret = get_option( 'twothirds_razorpay_webhook_secret', '' );
    if ( empty( $webhook_secret ) ) {
        return new WP_REST_Response( array( 'error' => 'Webhook secret not configured' ), 400 );
    }

    $raw_body  = $request->get_body();
    $signature = $request->get_header( 'x-razorpay-signature' );
    $expected  = hash_hmac( 'sha256', $raw_body, $webhook_secret );

    if ( empty( $signature ) || ! hash_equals( $expected, $signature ) ) {
        return new WP_REST_Response( array( 'error' => 'Invalid signature' ), 401 );
    }

    $payload = json_decode( $raw_body, true );
    if ( ! is_array( $payload ) || empty( $payload['event'] ) ) {
        return new WP_REST_Response( array( 'error' => 'Invalid payload' ), 400 );
    }

    if ( 'payment.captured' !== $payload['event'] ) {
        return new WP_REST_Response( array( 'status' => 'ignored' ), 200 );
    }

    $payment = isset( $payload['payload']['payment']['entity'] ) && is_array( $payload['payload']['payment']['entity'] )
        ? $payload['payload']['payment']['entity']
        : array();

    $payment_id    = isset( $payment['id'] ) ? sanitize_text_field( $payment['id'] ) : '';
    $amount_paise  = isset( $payment['amount'] ) ? intval( $payment['amount'] ) : 0;
    $notes         = isset( $payment['notes'] ) && is_array( $payment['notes'] ) ? $payment['notes'] : array();
    $amount_rupees = intval( round( $amount_paise / 100 ) );

    if ( $amount_rupees <= 0 ) {
        return new WP_REST_Response( array( 'status' => 'ignored_zero_amount' ), 200 );
    }

    $campaign_id = 0;

    if ( ! empty( $notes['campaign_id'] ) ) {
        $candidate = absint( $notes['campaign_id'] );
        if ( $candidate && 'campaign' === get_post_type( $candidate ) ) {
            $campaign_id = $candidate;
        }
    }

    if ( ! $campaign_id && ! empty( $notes['campaign_slug'] ) ) {
        $slug_query = new WP_Query( array(
            'post_type'      => 'campaign',
            'name'           => sanitize_title( $notes['campaign_slug'] ),
            'post_status'    => 'publish',
            'posts_per_page' => 1,
            'fields'         => 'ids',
        ) );
        if ( $slug_query->have_posts() ) {
            $campaign_id = intval( $slug_query->posts[0] );
        }
        wp_reset_postdata();
    }

    if ( ! $campaign_id && ! empty( $notes['payment_button_id'] ) ) {
        $btn_query = new WP_Query( array(
            'post_type'      => 'campaign',
            'post_status'    => 'publish',
            'posts_per_page' => 2,
            'fields'         => 'ids',
            'meta_query'     => array(
                array(
                    'key'   => 'campaign_razorpay_button_id',
                    'value' => sanitize_text_field( $notes['payment_button_id'] ),
                ),
            ),
        ) );
        if ( 1 === count( $btn_query->posts ) ) {
            $campaign_id = intval( $btn_query->posts[0] );
        }
        wp_reset_postdata();
    }

    if ( ! $campaign_id ) {
        return new WP_REST_Response( array( 'status' => 'no_matching_campaign' ), 200 );
    }

    // Prevent duplicate counting on webhook retries
    $processed = get_post_meta( $campaign_id, '_processed_razorpay_payments', true );
    if ( ! is_array( $processed ) ) {
        $processed = array();
    }
    if ( $payment_id && in_array( $payment_id, $processed, true ) ) {
        return new WP_REST_Response( array( 'status' => 'already_processed' ), 200 );
    }

    $current_raised = intval( get_post_meta( $campaign_id, 'campaign_raised_amount', true ) );
    $current_donors = intval( get_post_meta( $campaign_id, 'campaign_donor_count', true ) );

    update_post_meta( $campaign_id, 'campaign_raised_amount', $current_raised + $amount_rupees );
    update_post_meta( $campaign_id, 'campaign_donor_count', $current_donors + 1 );

    if ( $payment_id ) {
        $processed[] = $payment_id;
        if ( count( $processed ) > 500 ) {
            $processed = array_slice( $processed, -500 );
        }
        update_post_meta( $campaign_id, '_processed_razorpay_payments', $processed );
    }

    return new WP_REST_Response(
        array(
            'status'      => 'updated',
            'campaign_id' => $campaign_id,
            'added_inr'   => $amount_rupees,
        ),
        200
    );
}

/**
 * Seed Default Campaigns Once on First Setup
 */
function twothirds_insert_default_campaigns() {
    if ( get_option( 'twothirds_default_campaigns_seeded' ) ) {
        return;
    }

    if ( twothirds_count_all_posts( 'campaign' ) > 0 ) {
        update_option( 'twothirds_default_campaigns_seeded', '1' );
        return;
    }

    $default_campaigns = array(
        array(
            'title'         => 'Educare Digital Library & Evening Study Kits',
            'name'          => 'educare-study-kits',
            'excerpt'       => 'Equipping evening coastal study centres in Perumathura with bilingual books, solar study lamps, and STEM learning kits for 350+ fisherfolk children.',
            'content'       => 'Coastal children often lack quiet study spaces, reference books, and reliable evening lighting during monsoon power cuts. This campaign funds bilingual libraries, school exam workbooks, and digital learning tablets across our Perumathura Educare centers.',
            'category'      => 'Education',
            'timeline'      => 'Active • 2026 Goal',
            'status'        => 'urgent',
            'featured'      => '1',
            'target_amount' => 500000,
            'raised_amount' => 285000,
            'donor_count'   => 64,
            'impact_items'  => "₹500 — Monthly workbook & stationery kit for 1 coastal student\n₹2,500 — Reference books & STEM learning tools for a study center\n₹10,000 — Digital learning tablet & solar backup study station",
        ),
        array(
            'title'         => 'Coastal Mangrove & Estuary Resilience Drive',
            'name'          => 'mangrove-estuary-drive',
            'excerpt'       => 'Restoring protective mangrove buffers along the Perumathura estuary with local fisherfolk and youth eco-stewards to defend against tidal erosion.',
            'content'       => 'Rising sea surges threaten coastal homes and breeding grounds. Working alongside traditional fisherfolk and student volunteers, this campaign establishes native mangrove nurseries and supports shoreline clean-ups and youth climate workshops.',
            'category'      => 'Environment',
            'timeline'      => 'Monsoon & Tide Buffer 2026',
            'status'        => 'active',
            'featured'      => '0',
            'target_amount' => 350000,
            'raised_amount' => 140000,
            'donor_count'   => 31,
            'impact_items'  => "₹600 — Plant & nurture 10 native mangrove saplings\n₹3,000 — Estuary nursery upkeep & local steward stipend\n₹15,000 — Coastal Walk & Sea Voices climate workshop for 40 students",
        ),
        array(
            'title'         => 'Youth & Women Solar Dry-Fish Enterprise Units',
            'name'          => 'youth-solar-dryfish-units',
            'excerpt'       => 'Backing youth enterprise skills and solar-hybrid fish-drying cooperatives led by local SHGs so coastal families retain fair value without middlemen.',
            'content'       => 'Traditional fishing families often lose value at distressed dockside auctions. By funding hygienic solar drying racks, cooperative packaging, and youth digital bookkeeping training, this campaign helps local women and youth build year-round income resilience.',
            'category'      => 'Youth & Livelihood',
            'timeline'      => 'Cooperative Scale-Up 2026',
            'status'        => 'active',
            'featured'      => '0',
            'target_amount' => 400000,
            'raised_amount' => 195000,
            'donor_count'   => 42,
            'impact_items'  => "₹1,500 — Hygienic packaging & labeling supplies for a cooperative batch\n₹5,000 — Youth entrepreneurship & UPI bookkeeping workshop\n₹25,000 — Co-fund a solar-hybrid dry-fish rack for a women's SHG",
        ),
    );

    foreach ( $default_campaigns as $idx => $camp ) {
        $post_id = wp_insert_post( array(
            'post_title'   => $camp['title'],
            'post_name'    => $camp['name'],
            'post_excerpt' => $camp['excerpt'],
            'post_content' => $camp['content'],
            'post_status'  => 'publish',
            'post_type'    => 'campaign',
            'menu_order'   => $idx + 1,
        ) );

        if ( $post_id && ! is_wp_error( $post_id ) ) {
            update_post_meta( $post_id, 'campaign_category', $camp['category'] );
            update_post_meta( $post_id, 'campaign_timeline', $camp['timeline'] );
            update_post_meta( $post_id, 'campaign_status', $camp['status'] );
            update_post_meta( $post_id, 'campaign_featured', $camp['featured'] );
            update_post_meta( $post_id, 'campaign_is_80g', '1' );
            update_post_meta( $post_id, 'campaign_target_amount', $camp['target_amount'] );
            update_post_meta( $post_id, 'campaign_raised_amount', $camp['raised_amount'] );
            update_post_meta( $post_id, 'campaign_donor_count', $camp['donor_count'] );
            update_post_meta( $post_id, 'campaign_impact_items', $camp['impact_items'] );
        }
    }

    update_option( 'twothirds_default_campaigns_seeded', '1' );
}
add_action( 'init', 'twothirds_insert_default_campaigns', 45 );
?>
