import React from 'react';
import { motion } from 'motion/react';

/* ============================================================================
   BESPOKE EDITORIAL ILLUSTRATIONS (ANIMATED & NON-ANIMATED)
   Palette: Primary Pink #E85D91, Accent Red #D9364F, Blush #FFF3F7,
            Charcoal #25232A, Border #ECE6EA
   ============================================================================ */

/**
 * 1. ANIMATED: Subtle gleaming sparkle cluster for hero & section focal corners
 */
export const SparkleClusterAnimated: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 88 88"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <motion.path
      d="M44 10L50.5 31.5L72 38L50.5 44.5L44 66L37.5 44.5L16 38L37.5 31.5L44 10Z"
      fill="#FFF3F7"
      stroke="#E85D91"
      strokeWidth="1.75"
      strokeLinejoin="round"
      animate={{ scale: [1, 1.06, 1], opacity: [0.92, 1, 0.92] }}
      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '44px 38px' }}
    />
    <motion.path
      d="M70 54L72.6 62.4L81 65L72.6 67.6L70 76L67.4 67.6L59 65L67.4 62.4L70 54Z"
      fill="#D9364F"
      animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.75, 1, 0.75] }}
      transition={{ duration: 3.4, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '70px 65px' }}
    />
    <motion.circle
      cx="20"
      cy="66"
      r="3.2"
      fill="#E85D91"
      animate={{ y: [0, -3, 0], opacity: [0.65, 1, 0.65] }}
      transition={{ duration: 3.8, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
    />
  </svg>
);

/**
 * 2. ANIMATED: Architectural 4-stage booking journey illustration
 */
export const BookingJourneyIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 640 132"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Illustration showing four steps from CAD estimate to confirmed Toronto home cleaning"
    className={className}
  >
    {/* Connecting path */}
    <motion.path
      d="M74 66 H566"
      stroke="#F2D5E0"
      strokeWidth="2"
      strokeDasharray="5 6"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
    />

    {/* Node 1: Home & Calculator */}
    <motion.g
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: 0.05 }}
    >
      <circle cx="74" cy="66" r="34" fill="#FFFFFF" stroke="#E85D91" strokeWidth="1.6" />
      <rect x="59" y="48" width="30" height="36" rx="4" fill="#FFF3F7" stroke="#25232A" strokeWidth="1.5" />
      <rect x="64" y="53" width="20" height="7" rx="1.5" fill="#E85D91" opacity="0.25" />
      <circle cx="67" cy="67" r="2" fill="#25232A" />
      <circle cx="74" cy="67" r="2" fill="#25232A" />
      <circle cx="81" cy="67" r="2" fill="#D9364F" />
      <circle cx="67" cy="75" r="2" fill="#25232A" />
      <circle cx="74" cy="75" r="2" fill="#25232A" />
      <circle cx="81" cy="75" r="2" fill="#25232A" />
    </motion.g>

    {/* Node 2: Request Form Envelope */}
    <motion.g
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: 0.16 }}
    >
      <circle cx="238" cy="66" r="34" fill="#FFFFFF" stroke="#E85D91" strokeWidth="1.6" />
      <rect x="218" y="52" width="40" height="28" rx="4" fill="#FFF3F7" stroke="#25232A" strokeWidth="1.5" />
      <path d="M220 54L238 67L256 54" stroke="#D9364F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </motion.g>

    {/* Node 3: Personal Confirmation & Calendar */}
    <motion.g
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: 0.28 }}
    >
      <circle cx="402" cy="66" r="34" fill="#FFFFFF" stroke="#E85D91" strokeWidth="1.6" />
      <rect x="384" y="51" width="36" height="31" rx="4" fill="#FFF3F7" stroke="#25232A" strokeWidth="1.5" />
      <path d="M384 60H420" stroke="#25232A" strokeWidth="1.5" />
      <path d="M393 46V53M411 46V53" stroke="#E85D91" strokeWidth="1.8" strokeLinecap="round" />
      <motion.path
        d="M395 71L400 76L410 66"
        stroke="#D9364F"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5 }}
      />
    </motion.g>

    {/* Node 4: Sparkling Clean Home */}
    <motion.g
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: 0.4 }}
    >
      <circle cx="566" cy="66" r="34" fill="#FFF3F7" stroke="#D9364F" strokeWidth="1.7" />
      <path d="M549 66L566 51L583 66" stroke="#25232A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M554 64V80H578V64" stroke="#25232A" strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="562" y="70" width="8" height="10" rx="1" fill="#E85D91" opacity="0.35" stroke="#25232A" strokeWidth="1.2" />
      <motion.path
        d="M584 44L586 49.5L591.5 51.5L586 53.5L584 59L582 53.5L576.5 51.5L582 49.5L584 44Z"
        fill="#D9364F"
        animate={{ scale: [0.9, 1.12, 0.9] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '584px 51.5px' }}
      />
    </motion.g>
  </svg>
);

/**
 * 3. ANIMATED: Minimalist Toronto & GTA Skyline architectural illustration
 */
export const GtaSkylineIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 480 180"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Architectural line illustration of the Toronto skyline, condos, and residential homes"
    className={className}
  >
    {/* Subtle warm blush sun disc */}
    <motion.circle
      cx="374"
      cy="54"
      r="28"
      fill="#FFF3F7"
      stroke="#F2D5E0"
      strokeWidth="1.5"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '374px 54px' }}
    />

    {/* CN Tower silhouette */}
    <path
      d="M214 148V64L217 58H221L224 64V148"
      fill="#FFFFFF"
      stroke="#25232A"
      strokeWidth="1.5"
    />
    <path d="M219 16V58" stroke="#D9364F" strokeWidth="1.8" strokeLinecap="round" />
    <ellipse cx="219" cy="60" rx="11" ry="4" fill="#FFF3F7" stroke="#25232A" strokeWidth="1.5" />
    <ellipse cx="219" cy="43" rx="5" ry="2.5" fill="#E85D91" />

    {/* Left Toronto residential gabled houses */}
    <path d="M28 148V116L48 98L68 116V148H28Z" fill="#FFF3F7" stroke="#25232A" strokeWidth="1.5" strokeLinejoin="round" />
    <rect x="43" y="128" width="10" height="20" fill="#FFFFFF" stroke="#25232A" strokeWidth="1.3" />
    <rect x="37" y="114" width="8" height="8" fill="#E85D91" opacity="0.35" />
    <rect x="51" y="114" width="8" height="8" fill="#E85D91" opacity="0.35" />

    <path d="M74 148V110L96 92L118 110V148H74Z" fill="#FFFFFF" stroke="#25232A" strokeWidth="1.5" strokeLinejoin="round" />
    <rect x="85" y="112" width="22" height="14" rx="1.5" fill="#FFF3F7" stroke="#E85D91" strokeWidth="1.3" />

    {/* Mid-rise & high-rise condos */}
    <rect x="130" y="84" width="34" height="64" rx="2" fill="#FFFFFF" stroke="#25232A" strokeWidth="1.5" />
    <path d="M138 96H156M138 106H156M138 116H156M138 126H156" stroke="#E85D91" strokeWidth="1.4" strokeLinecap="round" />

    <rect x="172" y="68" width="32" height="80" rx="2" fill="#FFF3F7" stroke="#25232A" strokeWidth="1.5" />
    <path d="M180 82H196M180 94H196M180 106H196M180 118H196" stroke="#25232A" strokeWidth="1.2" opacity="0.45" strokeLinecap="round" />

    {/* Right downtown office & GTA suburban homes */}
    <rect x="242" y="76" width="38" height="72" rx="2" fill="#FFFFFF" stroke="#25232A" strokeWidth="1.5" />
    <path d="M250 90H272M250 102H272M250 114H272M250 126H272" stroke="#E85D91" strokeWidth="1.4" strokeLinecap="round" />

    <rect x="288" y="96" width="34" height="52" rx="2" fill="#FFF3F7" stroke="#25232A" strokeWidth="1.5" />
    <path d="M296 108H314M296 120H314M296 132H314" stroke="#25232A" strokeWidth="1.2" opacity="0.45" strokeLinecap="round" />

    {/* Suburban townhouse & tree */}
    <path d="M336 148V114L362 96L388 114V148H336Z" fill="#FFFFFF" stroke="#25232A" strokeWidth="1.5" strokeLinejoin="round" />
    <rect x="352" y="122" width="20" height="26" fill="#FFF3F7" stroke="#E85D91" strokeWidth="1.3" />
    <circle cx="418" cy="120" r="14" fill="#FFF3F7" stroke="#E85D91" strokeWidth="1.5" />
    <path d="M418 134V148" stroke="#25232A" strokeWidth="1.5" strokeLinecap="round" />

    {/* Lake Ontario shoreline & animated gleam */}
    <path d="M14 148H466" stroke="#25232A" strokeWidth="1.5" strokeLinecap="round" />
    <motion.path
      d="M84 162C122 156 158 168 196 162C234 156 270 168 308 162C346 156 382 168 418 162"
      stroke="#E85D91"
      strokeWidth="1.6"
      strokeLinecap="round"
      animate={{ x: [-4, 4, -4] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    />

    {/* Floating animated stars */}
    <motion.path
      d="M148 44L150.5 51.5L158 54L150.5 56.5L148 64L145.5 56.5L138 54L145.5 51.5L148 44Z"
      fill="#D9364F"
      animate={{ opacity: [0.45, 1, 0.45], scale: [0.9, 1.08, 0.9] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '148px 54px' }}
    />
  </svg>
);

/**
 * 4. ANIMATED: Checklist clipboard with sequentially drawn checkmarks
 */
export const ChecklistRevealIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 240 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Illustration of a structured room-by-room cleaning checklist"
    className={className}
  >
    <rect x="46" y="24" width="148" height="162" rx="14" fill="#FFF3F7" stroke="#E85D91" strokeWidth="1.6" />
    <rect x="58" y="38" width="124" height="136" rx="8" fill="#FFFFFF" stroke="#ECE6EA" strokeWidth="1.4" />
    <rect x="92" y="14" width="56" height="18" rx="6" fill="#FFFFFF" stroke="#25232A" strokeWidth="1.6" />
    <circle cx="120" cy="23" r="2.5" fill="#D9364F" />

    {[64, 98, 132].map((y, idx) => (
      <g key={y}>
        <rect x="74" y={y - 10} width="20" height="20" rx="5" fill="#FFF3F7" stroke="#E85D91" strokeWidth="1.4" />
        <motion.path
          d={`M79 ${y} L83 ${y + 4} L90 ${y - 4}`}
          stroke="#D9364F"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.15 * (idx + 1) }}
        />
        <line x1="104" y1={y - 2} x2="164" y2={y - 2} stroke="#25232A" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="104" y1={y + 6} x2="146" y2={y + 6} stroke="#77727A" strokeWidth="1.4" opacity="0.5" strokeLinecap="round" />
      </g>
    ))}

    <motion.path
      d="M204 42L206.5 49.5L214 52L206.5 54.5L204 62L201.5 54.5L194 52L201.5 49.5L204 42Z"
      fill="#D9364F"
      animate={{ scale: [0.9, 1.12, 0.9] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '204px 52px' }}
    />
  </svg>
);

/**
 * 5. NON-ANIMATED: Editorial home care composition (folded linen, botanical sprig, spotless glass)
 */
export const HomeCareEditorialIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 360 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Editorial line illustration of folded fresh linens, sparkling home window, and botanical care"
    className={className}
  >
    {/* Framed sunlit window arch */}
    <path
      d="M90 192V84C90 48.65 118.65 20 154 20H206C241.35 20 270 48.65 270 84V192H90Z"
      fill="#FFF3F7"
      stroke="#F2D5E0"
      strokeWidth="1.6"
    />
    <line x1="180" y1="20" x2="180" y2="192" stroke="#F2D5E0" strokeWidth="1.4" />
    <line x1="90" y1="104" x2="270" y2="104" stroke="#F2D5E0" strokeWidth="1.4" />

    {/* Stack of crisp folded towels */}
    <rect x="44" y="156" width="112" height="22" rx="6" fill="#FFFFFF" stroke="#25232A" strokeWidth="1.6" />
    <rect x="52" y="134" width="96" height="22" rx="6" fill="#FFF3F7" stroke="#25232A" strokeWidth="1.6" />
    <rect x="62" y="114" width="76" height="20" rx="6" fill="#FFFFFF" stroke="#E85D91" strokeWidth="1.6" />
    <line x1="60" y1="167" x2="140" y2="167" stroke="#E85D91" strokeWidth="1.4" strokeDasharray="3 4" />

    {/* Ceramic vase with botanical stem */}
    <path
      d="M236 178C230 162 232 142 246 130H268C282 142 284 162 278 178H236Z"
      fill="#FFFFFF"
      stroke="#25232A"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path d="M257 130C257 104 266 84 282 68" stroke="#25232A" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M257 110C244 104 238 92 242 82C252 84 260 96 257 110Z" fill="#FFF3F7" stroke="#E85D91" strokeWidth="1.5" />
    <path d="M266 92C278 90 290 80 292 68C280 68 268 78 266 92Z" fill="#FFF3F7" stroke="#E85D91" strokeWidth="1.5" />

    {/* Crisp static architectural gleam marks */}
    <path d="M138 56L141.5 66.5L152 70L141.5 73.5L138 84L134.5 73.5L124 70L134.5 66.5L138 56Z" fill="#D9364F" />
    <path d="M214 68L216 74L222 76L216 78L214 84L212 78L206 76L212 74L214 68Z" fill="#E85D91" />
    <line x1="24" y1="192" x2="336" y2="192" stroke="#25232A" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/**
 * 6. NON-ANIMATED: Pricing CAD blueprint & floorplan illustration
 */
export const PricingBlueprintIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 320 190"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Illustration of a residential floorplan and transparent CAD flat-rate estimate card"
    className={className}
  >
    {/* Architectural floorplan outline */}
    <rect x="26" y="34" width="166" height="122" rx="10" fill="#FFFFFF" stroke="#25232A" strokeWidth="1.6" />
    <line x1="108" y1="34" x2="108" y2="104" stroke="#25232A" strokeWidth="1.4" />
    <line x1="26" y1="104" x2="132" y2="104" stroke="#25232A" strokeWidth="1.4" />
    <path d="M132 104A20 20 0 0 0 152 84" stroke="#E85D91" strokeWidth="1.4" strokeDasharray="3 3" />
    <rect x="40" y="48" width="54" height="42" rx="4" fill="#FFF3F7" />
    <rect x="122" y="48" width="56" height="32" rx="4" fill="#FFF3F7" />

    {/* Floating CAD Quote Sheet */}
    <rect x="168" y="22" width="126" height="146" rx="12" fill="#FFF3F7" stroke="#E85D91" strokeWidth="1.6" />
    <rect x="182" y="38" width="98" height="28" rx="6" fill="#FFFFFF" stroke="#F2D5E0" strokeWidth="1.2" />
    <text x="195" y="57" fill="#D9364F" fontSize="14" fontWeight="700" fontFamily="Outfit, DM Sans, sans-serif">
      CAD $
    </text>
    <line x1="184" y1="84" x2="274" y2="84" stroke="#25232A" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="184" y1="100" x2="254" y2="100" stroke="#77727A" strokeWidth="1.4" strokeLinecap="round" />
    <line x1="184" y1="116" x2="264" y2="116" stroke="#77727A" strokeWidth="1.4" strokeLinecap="round" />
    <rect x="184" y="134" width="94" height="20" rx="5" fill="#D9364F" />
    <line x1="204" y1="144" x2="258" y2="144" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * 7. NON-ANIMATED: Editorial journal & guide reading illustration
 */
export const JournalReadingIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 280 170"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Editorial line illustration of an open Toronto cleaning guide and bookmark"
    className={className}
  >
    <path
      d="M36 42C36 35.4 41.4 30 48 30H126C133.7 30 140 36.3 140 44V146C140 139.4 134.6 134 128 134H48C41.4 134 36 128.6 36 122V42Z"
      fill="#FFFFFF"
      stroke="#25232A"
      strokeWidth="1.6"
    />
    <path
      d="M244 42C244 35.4 238.6 30 232 30H154C146.3 30 140 36.3 140 44V146C140 139.4 145.4 134 152 134H232C238.6 134 244 128.6 244 122V42Z"
      fill="#FFF3F7"
      stroke="#25232A"
      strokeWidth="1.6"
    />
    {/* Bookmark ribbon */}
    <path d="M204 30V72L213 64L222 72V30" fill="#D9364F" />

    {/* Editorial page lines */}
    <line x1="56" y1="54" x2="116" y2="54" stroke="#E85D91" strokeWidth="2" strokeLinecap="round" />
    <line x1="56" y1="70" x2="122" y2="70" stroke="#25232A" strokeWidth="1.4" opacity="0.65" strokeLinecap="round" />
    <line x1="56" y1="84" x2="112" y2="84" stroke="#25232A" strokeWidth="1.4" opacity="0.65" strokeLinecap="round" />
    <line x1="56" y1="98" x2="120" y2="98" stroke="#25232A" strokeWidth="1.4" opacity="0.65" strokeLinecap="round" />
    <line x1="56" y1="112" x2="96" y2="112" stroke="#25232A" strokeWidth="1.4" opacity="0.65" strokeLinecap="round" />

    <rect x="160" y="54" width="32" height="32" rx="6" fill="#FFFFFF" stroke="#E85D91" strokeWidth="1.4" />
    <path d="M176 62L178.2 68.8L185 71L178.2 73.2L176 80L173.8 73.2L167 71L173.8 68.8L176 62Z" fill="#D9364F" />
    <line x1="160" y1="100" x2="224" y2="100" stroke="#25232A" strokeWidth="1.4" opacity="0.65" strokeLinecap="round" />
    <line x1="160" y1="114" x2="210" y2="114" stroke="#25232A" strokeWidth="1.4" opacity="0.65" strokeLinecap="round" />
  </svg>
);

/**
 * 8. NON-ANIMATED: Direct communication channels editorial illustration
 */
export const ContactChannelsIllustration: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    viewBox="0 0 280 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
    aria-label="Illustration representing telephone, email, and WhatsApp communication channels"
    className={className}
  >
    {/* Chat bubble back */}
    <rect x="34" y="28" width="128" height="74" rx="14" fill="#FFF3F7" stroke="#E85D91" strokeWidth="1.6" />
    <path d="M58 102L46 118V102" fill="#FFF3F7" stroke="#E85D91" strokeWidth="1.6" strokeLinejoin="round" />
    <line x1="56" y1="54" x2="138" y2="54" stroke="#25232A" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="56" y1="70" x2="116" y2="70" stroke="#77727A" strokeWidth="1.5" strokeLinecap="round" />

    {/* Envelope / reply card front */}
    <rect x="118" y="64" width="128" height="74" rx="14" fill="#FFFFFF" stroke="#25232A" strokeWidth="1.6" />
    <path d="M124 70L182 106L240 70" stroke="#D9364F" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="234" cy="40" r="10" fill="#FFF3F7" stroke="#D9364F" strokeWidth="1.5" />
    <path d="M234 34V46M228 40H240" stroke="#D9364F" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);
