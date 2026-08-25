import { Mail, MessageCircle, ExternalLink } from 'lucide-react';

export default function Contact() {
    return (
        <>
            <section id="contact" className="relative py-24 bg-grid">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="mb-12">
                        <div
                            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/50 mb-6">
                            <span className="text-xs font-mono text-emerald-500">06 — Contact</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 typewriter-trigger min-h-[36px] md:min-h-[40px]">Let's work together</h2>
                        <p className="text-muted-foreground leading-relaxed max-w-2xl">
                            Open to freelance projects, collaborations, and full-time opportunities. Feel free to reach out through any of these platforms!
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
                        {/* Email Card */}
                        <a href="mailto:ziids1933@gmail.com" className="group relative p-6 rounded-xl border border-border bg-card card-hover glow flex flex-col justify-between transition-all duration-300">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500/20 transition-colors">
                                    <Mail className="w-5 h-5" strokeWidth="2" />
                                </div>
                                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" strokeWidth="2" />
                            </div>
                            <div>
                                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">Email</p>
                                <p className="text-sm font-semibold text-foreground break-all">ziids1933@gmail.com</p>
                            </div>
                        </a>

                        {/* GitHub Card */}
                        <a href="https://github.com/DrelezTM" target="_blank" rel="noopener noreferrer" className="group relative p-6 rounded-xl border border-border bg-card card-hover glow flex flex-col justify-between transition-all duration-300">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500/20 transition-colors">
                                    <svg className="w-7 h-7" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                        <path d="M280.5 426.5C214.5 418.5 168 371 168 309.5C168 284.5 177 257.5 192 239.5C185.5 223 186.5 188 194 173.5C214 171 241 181.5 257 196C276 190 296 187 320.5 187C345 187 365 190 383 195.5C398.5 181.5 426 171 446 173.5C453 187 454 222 447.5 239C463.5 258 472 283.5 472 309.5C472 371 425.5 417.5 358.5 426C375.5 437 387 461 387 488.5L387 540.5C387 555.5 399.5 564 414.5 558C505 523.5 576 433 576 321C576 179.5 461 64 319.5 64C178 64 64 179.5 64 321C64 432 134.5 524 229.5 558.5C243 563.5 256 554.5 256 541L256 501C249 504 240 506 232 506C199 506 179.5 488 165.5 454.5C160 441 154 433 142.5 431.5C136.5 431 134.5 428.5 134.5 425.5C134.5 419.5 144.5 415 154.5 415C169 415 181.5 424 194.5 442.5C204.5 457 215 463.5 227.5 463.5C240 463.5 248 459 259.5 447.5C268 439 274.5 431.5 280.5 426.5z"/>
                                    </svg>
                                </div>
                                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" strokeWidth="2" />
                            </div>
                            <div>
                                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">GitHub</p>
                                <p className="text-sm font-semibold text-foreground">github.com/DrelezTM</p>
                            </div>
                        </a>

                        {/* LinkedIn Card */}
                        <a href="https://www.linkedin.com/in/yazid-yusuf" target="_blank" rel="noopener noreferrer" className="group relative p-6 rounded-xl border border-border bg-card card-hover glow flex flex-col justify-between transition-all duration-300">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500/20 transition-colors">
                                    <svg className="w-7 h-7" fill="currentColor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                                        <path d="M512 96L127.9 96C110.3 96 96 110.5 96 128.3L96 511.7C96 529.5 110.3 544 127.9 544L512 544C529.6 544 544 529.5 544 511.7L544 128.3C544 110.5 529.6 96 512 96zM231.4 480L165 480L165 266.2L231.5 266.2L231.5 480L231.4 480zM198.2 160C219.5 160 236.7 177.2 236.7 198.5C236.7 219.8 219.5 237 198.2 237C176.9 237 159.7 219.8 159.7 198.5C159.7 177.2 176.9 160 198.2 160zM480.3 480L413.9 480L413.9 376C413.9 351.2 413.4 319.3 379.4 319.3C344.8 319.3 339.5 346.3 339.5 374.2L339.5 480L273.1 480L273.1 266.2L336.8 266.2L336.8 295.4L337.7 295.4C346.6 278.6 368.3 260.9 400.6 260.9C467.8 260.9 480.3 305.2 480.3 362.8L480.3 480z"/>
                                    </svg>
                                </div>
                                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" strokeWidth="2" />
                            </div>
                            <div>
                                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">LinkedIn</p>
                                <p className="text-sm font-semibold text-foreground">linkedin.com/in/yazid-yusuf</p>
                            </div>
                        </a>

                        {/* WhatsApp Card */}
                        <a href="https://wa.me/+6285161661805" target="_blank" rel="noopener noreferrer" className="group relative p-6 rounded-xl border border-border bg-card card-hover glow flex flex-col justify-between transition-all duration-300">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500/20 transition-colors">
                                    <svg className="w-7 h-7" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 640 640">
                                        <path d="M476.9 161.1C435 119.1 379.2 96 319.9 96C197.5 96 97.9 195.6 97.9 318C97.9 357.1 108.1 395.3 127.5 429L96 544L213.7 513.1C246.1 530.8 282.6 540.1 319.8 540.1L319.9 540.1C442.2 540.1 544 440.5 544 318.1C544 258.8 518.8 203.1 476.9 161.1zM319.9 502.7C286.7 502.7 254.2 493.8 225.9 477L219.2 473L149.4 491.3L168 423.2L163.6 416.2C145.1 386.8 135.4 352.9 135.4 318C135.4 216.3 218.2 133.5 320 133.5C369.3 133.5 415.6 152.7 450.4 187.6C485.2 222.5 506.6 268.8 506.5 318.1C506.5 419.9 421.6 502.7 319.9 502.7zM421.1 364.5C415.6 361.7 388.3 348.3 383.2 346.5C378.1 344.6 374.4 343.7 370.7 349.3C367 354.9 356.4 367.3 353.1 371.1C349.9 374.8 346.6 375.3 341.1 372.5C308.5 356.2 287.1 343.4 265.6 306.5C259.9 296.7 271.3 297.4 281.9 276.2C283.7 272.5 282.8 269.3 281.4 266.5C280 263.7 268.9 236.4 264.3 225.3C259.8 214.5 255.2 216 251.8 215.8C248.6 215.6 244.9 215.6 241.2 215.6C237.5 215.6 231.5 217 226.4 222.5C221.3 228.1 207 241.5 207 268.8C207 296.1 226.9 322.5 229.6 326.2C232.4 329.9 268.7 385.9 324.4 410C359.6 425.2 373.4 426.5 391 423.9C401.7 422.3 423.8 410.5 428.4 397.5C433 384.5 433 373.4 431.6 371.1C430.3 368.6 426.6 367.2 421.1 364.5z"/>
                                    </svg>
                                </div>
                                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" strokeWidth="2" />
                            </div>
                            <div>
                                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-1">WhatsApp</p>
                                <p className="text-sm font-semibold text-foreground">+62 851-6166-1805</p>
                            </div>
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}