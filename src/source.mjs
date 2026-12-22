// The website is built from this reviewed snapshot. No app checkout is needed to build it.
export const android = {
  version: '1.1.0+4',
  commit: '5fc66da68b165495628786c8c0a9d1646ce31183',
  // Android screens and localized text can be checked independently of the formal models.
  uiCommit: '5fc66da68b165495628786c8c0a9d1646ce31183',
  // The launcher icon and Android unlock flow have a separate review baseline.
  logoCommit: '500b3c0b32a54c97cdbc9d810c725fe4faf59f43',
  // The privacy revision covers icon selection, app signers and clipboard markers.
  legalCommit: 'd2761b6e808ea35d494c94c4754afffa3bf91557',
  legalVersion: '2026-12-22',
  termsVersion: '2026-12-21',
  webNotice: '2026-12-22',
  reviewed: '2026-12-22',
  lean: '4.15.0'
};

// Public index of theorem names in declaration order, including helpers and examples.
export const models = {
  Lockout: [
    'lockoutFor_def', 'double_succ',
    'double_le_max', 'le_double',
    'double_le_succ', 'free_tries',
    'waits_after_free_tries', 'wait_at_most_an_hour',
    'wait_never_shrinks', 'wait_monotone',
    'wait_table', 'every_try_counts',
    'try_saves_wait', 'clock_back_restarts_wait',
    'success_clears'
  ],
  BackgroundLock: [
    'limit_def', 'limit_positive',
    'limit_bounded', 'off_still_locks',
    'off_short_trip_stays_open', 'stays_locked'
  ],
  Rekey: [
    'reseal_opens_with_new', 'reseal_old_key_fails',
    'reseal_keeps_plain', 'reseal_keeps_empty',
    'reseal_keeps_others', 'Each.keeps',
    'step_keeps_inv', 'reach_keeps_inv',
    'recover_new_finishes', 'recover_old_prepared',
    'recover_old_replacing', 'recover_no_record',
    'every_stop_is_recoverable'
  ],
  SyncDecision: [
    'merge_keeps_delete', 'merge_deleted_stays',
    'merge_absent', 'risk_iff_load_differs',
    'resurrect_is_risk', 'old_risk_le',
    'old_risk_misses_only_restores', 'merge_twice',
    'risk_not_absent', 'preview_covers_restored',
    'mem_preview_iff', 'preview_empty_iff',
    'mergeV_keeps_deletes', 'mergeV_twice',
    'replace_needs_consent', 'changed_input_invalidates_consent',
    'no_consent_no_replace', 'valid_consent_commits',
    'no_risk_commits', 'cancel_preserves_vault',
    'refused_replace_preserves', 'skip_keeps_vault',
    'replaced_matches_preview', 'covers01',
    'sync01_merge', 'old_rule_misses_restore',
    'sync01_preview', 'sync01_needs_yes',
    'sync01_yes_loads', 'code_loses_only_shown',
    'code_new_risk_asks', 'code_same_list_goes'
  ],
  SyncCommit: [
    'start_inv', 'step_keeps_inv',
    'reach_inv', 'every_stop_recovers',
    'handled_means_written', 'second_merge_finds_nothing',
    'second_load_finds_nothing', 'kept_time_ignored_while_present',
    'delete_record_first', 'old_order_loses_record',
    'old_order_brings_back', 'new_order_keeps_deleted',
    'failed_after_write_loses_record', 'forget_only_present'
  ],
  FolderDiff: [
    'incoming_iff_changes', 'empty_folder_detected',
    'rename_detected', 'rename_newer_wins',
    'folder_delete_kept', 'old_folder_loses_to_delete',
    'move_incoming_iff', 'move_detected',
    'same_place_quiet', 'equal_is_quiet',
    'no_dangling_folder', 'place_keeps',
    'final_place_exists', 'final_place_changes',
    'gone_folder_to_top', 'newIncoming_iff',
    'sync04', 'sync04_move'
  ],
  SessionGate: [
    'off_goes_ahead', 'unknown_is_on',
    'locked_never_goes_ahead', 'lock_ends_grace',
    'background_ends_grace', 'turn_off_ends_grace',
    'check_across_lock_does_not_count', 'check_while_locked_does_not_count',
    'grace_ends', 'passed_check_counts',
    'step_inv', 'okSession_le',
    'grace_has_a_check', 'go_ahead_has_a_check',
    'turning_off_asks', 'both_needs_wall',
    'clock_back_cannot_extend'
  ],
  RestoreFlow: [
    'applyAll_append', 'unknown_changes_nothing',
    'keeps_writes_key', 'keeps_note_keeps_key',
    'keeps_unlock_whatever_stops', 'abandon_done_is_clean',
    'closed_before_flag_leaves_offer', 'no_restored_key_left',
    'no_save_keeps_key', 'stale_then_new_is_new',
    'stale_then_new_no_key', 'abort_clean',
    'launch_twice', 'abort_twice_drops_kept_key',
    'guarded_abort_twice', 'fixed_cancel_twice_keeps_key'
  ],
  AutofillFlow: [
    'pick_fill', 'fill_needs_unlock',
    'gate_on', 'fill_needs_check',
    'account_only_needs_check', 'off_fills_without_check',
    'lock_then_fill_asks', 'background_then_fill_asks',
    'secret_mem', 'fill_only_picked',
    'fill_alone_iff', 'lone_pin_asks',
    'account_only_answer', 'no_password_box_no_password',
    'no_account_box_no_account', 'untrusted_asks_target',
    'untrusted_signer_never_remembers', 'remember_only_with_fill',
    'trusted_fills', 'new_password_saved_after_check',
    'new_password_fill_after_save', 'native_only_matching_token',
    'native_once'
  ]
};

export const theoremCount = Object.values(models).flat().length;
