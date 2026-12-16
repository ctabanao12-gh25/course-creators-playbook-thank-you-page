import type React from 'react';
import { Icon } from './Icon';

export function WhatYoullHave() {
  return (
    <section className="section ecosystem" id="running" data-section="">
      <div className="wrap">
        <h2>
          {"What you’ll have running by "}
          <span className="nb">lesson 10</span>
        </h2>
        <ul className="bento">
          <li className="card card-wide card-channels" data-card="">
            <h3>A free community with announcement, intro, and wins channels</h3>
            <div className="dm dm-channels" role="img" aria-label="Three channels in a new community: an announcement, an introduction and a win arrive in turn">
              <div className="w">
                <aside>
                  <span className="u-group">
                    <span className="u-badge">
                      <Icon name="users" />
                    </span>
                    <b>
                      <span data-community="">Your community</span>
                    </b>
                  </span>
                  <span className="dc-ch" style={{ '--o': "0" } as React.CSSProperties}>
                    <Icon name="announcements" />
                    Announcements
                  </span>
                  <span className="dc-ch" style={{ '--o': "1" } as React.CSSProperties}>
                    <Icon name="introductions" />
                    Introductions
                  </span>
                  <span className="dc-ch" style={{ '--o': "2" } as React.CSSProperties}>
                    <Icon name="wins" />
                    Wins
                  </span>
                </aside>
                <div className="dc-feed">
                  <div className="dc-in" style={{ '--o': "2" } as React.CSSProperties}>
                    <div>
                      <article className="u-post ">
                        <header>
                          <span className="av tone-2 ">ML</span>
                          <span className="u-by">
                            <b>Marcus Lee</b>
                            <small>posted in Wins</small>
                          </span>
                          <time>1h</time>
                          <Icon name="dots" className="mute" />
                        </header>
                        <div className="u-body">
                          <p>Finished lesson 1.</p>
                        </div>
                        <footer>
                          <span className="u-react" data-like="">
                            <span className="stack">
                              <span className="av av-me " data-initials="">Y</span>
                              <span className="av tone-3 ">EC</span>
                            </span>
                            <Icon name="like" />
                            Like
                            <i className="u-count">1</i>
                          </span>
                          <span>
                            <Icon name="comment" />
                            Comment
                            <i>3</i>
                          </span>
                          <span className="u-share">
                            <Icon name="share" />
                            Share
                          </span>
                        </footer>
                      </article>
                    </div>
                  </div>
                  <div className="dc-in" style={{ '--o': "1" } as React.CSSProperties}>
                    <div>
                      <article className="u-post ">
                        <header>
                          <span className="av tone-1 ">PS</span>
                          <span className="u-by">
                            <b>Priya Shah</b>
                            <small>posted in Introductions</small>
                          </span>
                          <time>Now</time>
                          <Icon name="dots" className="mute" />
                        </header>
                        <div className="u-body">
                          <p>Hi everyone, I’m Priya. I just joined.</p>
                        </div>
                        <footer>
                          <span className="u-react" data-like="">
                            <Icon name="like" />
                            Like
                            <i className="u-count">1</i>
                          </span>
                          <span>
                            <Icon name="comment" />
                            Comment
                            <i>2</i>
                          </span>
                          <span className="u-share">
                            <Icon name="share" />
                            Share
                          </span>
                        </footer>
                      </article>
                    </div>
                  </div>
                  <div className="dc-in" style={{ '--o': "0" } as React.CSSProperties}>
                    <div>
                      <article className="u-post ">
                        <header>
                          <span className="av av-me " data-initials="">Y</span>
                          <span className="u-by">
                            <b data-creator="">You</b>
                            <small>posted in Announcements</small>
                          </span>
                          <time>1h</time>
                          <Icon name="dots" className="mute" />
                        </header>
                        <strong className="u-title">Lesson 1 is open</strong>
                        <div className="u-body">
                          <p>Start here.</p>
                        </div>
                        <footer>
                          <span className="u-react" data-like="">
                            <span className="stack">
                              <span className="av tone-1 ">PS</span>
                              <span className="av tone-2 ">ML</span>
                              <span className="av tone-3 ">EC</span>
                            </span>
                            <Icon name="like" />
                            Like
                            <i className="u-count">1</i>
                          </span>
                          <span>
                            <Icon name="comment" />
                            Comment
                            <i>4</i>
                          </span>
                          <span className="u-share">
                            <Icon name="share" />
                            Share
                          </span>
                        </footer>
                      </article>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li className="card card-course" data-card="">
            <h3>A free course built around one big promise</h3>
            <div className="dm dm-course" role="img" aria-label="A free course with its promise on the cover. Lesson 1 starts to play">
              <div className="w dl-course">
                <div className="dl-cover">
                  <svg className="wave" viewBox="0 0 360 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3.0 48.0V52.0M9.0 43.3V56.7M15.0 40.6V59.4M21.0 42.4V57.6M27.0 45.2V54.8M33.0 43.8V56.2M39.0 37.3V62.7M45.0 31.3V68.7M51.0 33.7V66.3M57.0 41.6V58.4M63.0 24.4V75.6M69.0 14.8V85.2M75.0 20.4V79.6M81.0 37.9V62.1M87.0 30.8V69.2M93.0 23.7V76.3M99.0 29.5V70.5M105.0 39.4V60.6M111.0 42.4V57.6M117.0 35.1V64.9M123.0 25.0V75.0M129.0 24.6V75.4M135.0 39.5V60.5M141.0 21.4V78.6M147.0 4.7V95.3M153.0 7.1V92.9M159.0 27.7V72.3M165.0 31.2V68.8M171.0 17.1V82.9M177.0 20.3V79.7M183.0 33.2V66.8M189.0 41.9V58.1M195.0 39.2V60.8M201.0 29.1V70.9M207.0 24.4V75.6M213.0 34.4V65.6M219.0 28.5V71.5M225.0 9.3V90.7M231.0 6.2V93.8M237.0 22.1V77.9M243.0 38.3V61.7M249.0 20.8V79.2M255.0 19.2V80.8M261.0 30.0V70.0M267.0 41.4V58.6M273.0 42.4V57.6M279.0 37.9V62.1M285.0 32.2V67.8M291.0 35.7V64.3M297.0 39.0V61.0M303.0 25.2V74.8M309.0 20.5V79.5M315.0 28.4V71.6M321.0 43.4V56.6M327.0 34.8V65.2M333.0 32.6V67.4M339.0 38.0V62.0M345.0 44.5V55.5M351.0 46.3V53.7M357.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <svg className="wave" viewBox="0 0 360 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3.0 48.0V52.0M9.0 43.3V56.7M15.0 40.6V59.4M21.0 42.4V57.6M27.0 45.2V54.8M33.0 43.8V56.2M39.0 37.3V62.7M45.0 31.3V68.7M51.0 33.7V66.3M57.0 41.6V58.4M63.0 24.4V75.6M69.0 14.8V85.2M75.0 20.4V79.6M81.0 37.9V62.1M87.0 30.8V69.2M93.0 23.7V76.3M99.0 29.5V70.5M105.0 39.4V60.6M111.0 42.4V57.6M117.0 35.1V64.9M123.0 25.0V75.0M129.0 24.6V75.4M135.0 39.5V60.5M141.0 21.4V78.6M147.0 4.7V95.3M153.0 7.1V92.9M159.0 27.7V72.3M165.0 31.2V68.8M171.0 17.1V82.9M177.0 20.3V79.7M183.0 33.2V66.8M189.0 41.9V58.1M195.0 39.2V60.8M201.0 29.1V70.9M207.0 24.4V75.6M213.0 34.4V65.6M219.0 28.5V71.5M225.0 9.3V90.7M231.0 6.2V93.8M237.0 22.1V77.9M243.0 38.3V61.7M249.0 20.8V79.2M255.0 19.2V80.8M261.0 30.0V70.0M267.0 41.4V58.6M273.0 42.4V57.6M279.0 37.9V62.1M285.0 32.2V67.8M291.0 35.7V64.3M297.0 39.0V61.0M303.0 25.2V74.8M309.0 20.5V79.5M315.0 28.4V71.6M321.0 43.4V56.6M327.0 34.8V65.2M333.0 32.6V67.4M339.0 38.0V62.0M345.0 44.5V55.5M351.0 46.3V53.7M357.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                  </svg>
                  <b>Your one big promise</b>
                  <span className="dl-play">
                    <Icon name="play" />
                  </span>
                </div>
                <ul>
                  <li className="on">
                    <i>1</i>
                    <span>Lesson 1</span>
                  </li>
                  <li>
                    <i>2</i>
                    <span>Lesson 2</span>
                  </li>
                  <li>
                    <i>3</i>
                    <span>Lesson 3</span>
                  </li>
                  <li>
                    <i>4</i>
                    <span>Lesson 4</span>
                  </li>
                </ul>
              </div>
            </div>
          </li>
          <li className="card card-welcomePost" data-card="">
            <h3>A pinned welcome post that tells new members what to do first</h3>
            <div className="dm dm-welcomePost" role="img" aria-label="A welcome post with three first steps. The sales pitch at the end is selected and deleted, then the post is pinned">
              <div className="w">
                <span className="dw-pin">
                  <Icon name="pin" />
                  Pinned
                </span>
                <header className="dw-by">
                  <span className="av av-me " data-initials="">Y</span>
                  <span className="u-by">
                    <b data-creator="">You</b>
                    <small>posted in Announcements</small>
                  </span>
                  <Icon name="dots" className="mute" />
                </header>
                <strong className="dw-title">Welcome. Here’s what to do first</strong>
                <ol className="dw-steps">
                  <li style={{ '--n': "0" } as React.CSSProperties}>
                    <i>
                      <Icon name="introductions" />
                    </i>
                    <span>Say hi in Introductions</span>
                  </li>
                  <li style={{ '--n': "1" } as React.CSSProperties}>
                    <i>
                      <Icon name="play" />
                    </i>
                    <span>Watch lesson 1</span>
                  </li>
                  <li style={{ '--n': "2" } as React.CSSProperties}>
                    <i>
                      <Icon name="wins" />
                    </i>
                    <span>Post your first win</span>
                  </li>
                </ol>
                <div className="dw-pitch">
                  <p>
                    <span>P.S. My paid offer is open.</span>
                  </p>
                </div>
                <footer className="dw-foot">
                  <span>
                    <Icon name="like" />
                    Like
                  </span>
                  <span>
                    <Icon name="comment" />
                    Comment
                  </span>
                </footer>
              </div>
              <svg className="cursor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 2.8 20.2 10 13 12.6 9.8 19.8z" fill="#07223D" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
          </li>
          <li className="card card-signup" data-card="">
            <h3>A signup page with a form that adds members automatically</h3>
            <div className="dm dm-signup" role="img" aria-label="Someone fills in the signup form and appears in the member list">
              <div className="w df-page">
                <b>Your free course</b>
                <span className="df-in">
                  <small>First name</small>
                  <span>Priya</span>
                </span>
                <span className="df-in f2">
                  <small>Email</small>
                  <span>priya@example.com</span>
                </span>
                <span className="u-btn go">Join free</span>
              </div>
              <div className="w df-members">
                <small>Members</small>
                <span className="df-row new">
                  <span className="av tone-1 ">PS</span>
                  <b>Priya Shah</b>
                  <i className="u-tick on">
                    <Icon name="check" />
                  </i>
                </span>
                <span className="df-row">
                  <span className="av tone-2 ">ML</span>
                  <b>Marcus Lee</b>
                </span>
              </div>
              <svg className="cursor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 2.8 20.2 10 13 12.6 9.8 19.8z" fill="#07223D" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </div>
          </li>
          <li className="card card-followUp" data-card="">
            <h3>
              {"A welcome email, then a text "}
              <span className="nb">30 seconds</span>
              {" later"}
            </h3>
            <div className="dm dm-followUp" role="img" aria-label="A phone lock screen. A welcome email arrives, then a text 30 seconds later">
              <div className="phone">
                <div className="ph-screen">
                  <i className="ph-island" />
                  <span className="ph-day">Tuesday</span>
                  <span className="ph-time">9:41</span>
                  <div className="u-note n-mail">
                    <i>
                      <Icon name="mail" />
                    </i>
                    <div>
                      <span>
                        <b>
                          <span data-community="">Your community</span>
                        </b>
                        <time>30s ago</time>
                      </span>
                      <strong>You’re in. Open lesson 1.</strong>
                      <p>Your lesson 1 link is inside.</p>
                    </div>
                  </div>
                  <span className="ph-wait">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <circle cx="12" cy="12" r="9" pathLength={1} />
                    </svg>
                    30 seconds later
                  </span>
                  <div className="u-note n-text">
                    <i>
                      <Icon name="text" />
                    </i>
                    <div>
                      <span>
                        <b>
                          <span data-community="">Your community</span>
                        </b>
                        <time>now</time>
                      </span>
                      <p>Hi Priya, lesson 1 is in your inbox.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li className="card card-keyword" data-card="">
            <h3>A keyword comment on Facebook or Instagram that sends a private message</h3>
            <div className="dm dm-keyword" role="img" aria-label="Someone comments the word join on a post. A workflow sees it and sends a private message">
              <div className="w dk-post">
                <header>
                  <span className="av av-me " data-initials="">Y</span>
                  <b data-creator="">You</b>
                  <Icon name="dots" className="mute" />
                </header>
                <div className="u-poster">
                  <b>Comment JOIN for my free course</b>
                  <svg className="wave" viewBox="0 0 204 100" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3.0 48.0V52.0M9.0 41.5V58.5M15.0 37.9V62.1M21.0 40.3V59.7M27.0 44.2V55.8M33.0 42.3V57.7M39.0 33.5V66.5M45.0 25.7V74.3M51.0 29.0V71.0M57.0 39.6V60.4M63.0 17.3V82.7M69.0 5.5V94.5M75.0 13.2V86.8M81.0 35.4V64.6M87.0 27.0V73.0M93.0 19.0V81.0M99.0 26.4V73.6M105.0 38.2V61.8M111.0 41.8V58.2M117.0 34.1V65.9M123.0 24.1V75.9M129.0 24.4V75.6M135.0 39.8V60.2M141.0 23.4V76.6M147.0 10.0V90.0M153.0 14.1V85.9M159.0 32.2V67.8M165.0 36.0V64.0M171.0 27.9V72.1M177.0 31.9V68.1M183.0 40.6V59.4M189.0 45.6V54.4M195.0 45.6V54.4M201.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                  </svg>
                </div>
                <div className="dk-say">
                  <span className="av tone-1 ">PS</span>
                  <p>
                    <b>Priya Shah</b>
                    <span>JOIN</span>
                  </p>
                </div>
              </div>
              <div className="dk-rule">
                <i>
                  <Icon name="bolt" />
                </i>
                <span>
                  <small>Trigger</small>
                  <b>Comment contains “JOIN”</b>
                </span>
              </div>
              <div className="w dk-chat">
                <header className="w-bar">
                  <span className="av tone-1 ">PS</span>
                  <b>Priya Shah</b>
                  <Icon name="send" className="mute" />
                </header>
                <div className="dk-log">
                  <span className="dk-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <div className="dk-msg">
                    <p>Hi Priya. Here is the link to join.</p>
                    <span>Join free</span>
                  </div>
                </div>
              </div>
            </div>
          </li>
          <li className="card card-wide card-path" data-card="">
            <h3>A clear path from your free community to your paid offer</h3>
            <div className="dm dm-path" role="img" aria-label="A member introduces herself in the community, finishes the free course, then opens the paid offer">
              <ol className="dp-path">
                <li>
                  <div className="w">
                    <header>
                      <span className="u-badge">
                        <Icon name="users" />
                      </span>
                      <b>
                        <span data-community="">Your community</span>
                      </b>
                      <span className="dp-faces">
                        <span className="av tone-1 ">PS</span>
                        <span className="av tone-2 ">ML</span>
                        <span className="av tone-3 ">EC</span>
                        <span className="av tone-4 ">TB</span>
                      </span>
                    </header>
                    <p className="dp-hi">
                      <span className="av tone-1 ">PS</span>
                      <span>
                        <b>Priya Shah</b>
                        <small>Posted in Introductions</small>
                      </span>
                    </p>
                    <p className="dp-hi">
                      <span className="av tone-2 ">ML</span>
                      <span>
                        <b>Marcus Lee</b>
                        <small>Posted in Wins</small>
                      </span>
                    </p>
                    <p className="dp-hi">
                      <span className="av tone-3 ">EC</span>
                      <span>
                        <b>Elena Costa</b>
                        <small>Joined</small>
                      </span>
                    </p>
                  </div>
                </li>
                <li>
                  <div className="w">
                    <div className="dp-film">
                      <span className="u-cover ">
                        <svg className="wave" viewBox="0 0 264 100" preserveAspectRatio="none" aria-hidden="true">
                          <path d="M3.0 48.0V52.0M9.0 42.4V57.6M15.0 39.2V60.8M21.0 41.3V58.7M27.0 44.7V55.3M33.0 43.0V57.0M39.0 35.3V64.7M45.0 28.4V71.6M51.0 31.2V68.8M57.0 40.5V59.5M63.0 20.5V79.5M69.0 9.6V90.4M75.0 16.2V83.8M81.0 36.4V63.6M87.0 28.4V71.6M93.0 20.7V79.3M99.0 27.3V72.7M105.0 38.5V61.5M111.0 41.9V58.1M117.0 34.0V66.0M123.0 23.4V76.6M129.0 23.2V76.8M135.0 39.1V60.9M141.0 20.6V79.4M147.0 4.1V95.9M153.0 7.2V92.8M159.0 28.1V71.9M165.0 31.9V68.1M171.0 19.0V81.0M177.0 22.6V77.4M183.0 34.8V65.2M189.0 42.7V57.3M195.0 40.6V59.4M201.0 32.7V67.3M207.0 29.7V70.3M213.0 37.9V62.1M219.0 34.4V65.6M225.0 22.7V77.3M231.0 22.8V77.2M237.0 34.0V66.0M243.0 43.4V56.6M249.0 37.5V62.5M255.0 40.2V59.8M261.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                        </svg>
                        <b>Your free course</b>
                      </span>
                    </div>
                    <span className="dp-prog">
                      <i />
                    </span>
                    <ul>
                      <li>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                        <span>Lesson 1</span>
                      </li>
                      <li>
                        <i className="u-tick on">
                          <Icon name="check" />
                        </i>
                        <span>Lesson 2</span>
                      </li>
                    </ul>
                  </div>
                </li>
                <li>
                  <div className="w dp-paid">
                    <div className="dp-art">
                      <b>Your paid offer</b>
                      <svg className="wave" viewBox="0 0 240 100" preserveAspectRatio="none" aria-hidden="true">
                        <path d="M3.0 48.0V52.0M9.0 42.1V57.9M15.0 38.7V61.3M21.0 41.0V59.0M27.0 44.5V55.5M33.0 42.7V57.3M39.0 34.7V65.3M45.0 27.4V72.6M51.0 30.4V69.6M57.0 40.2V59.8M63.0 19.3V80.7M69.0 8.1V91.9M75.0 15.0V85.0M81.0 36.0V64.0M87.0 27.8V72.2M93.0 19.9V80.1M99.0 26.8V73.2M105.0 38.3V61.7M111.0 41.8V58.2M117.0 33.9V66.1M123.0 23.3V76.7M129.0 23.3V76.7M135.0 39.2V60.8M141.0 21.1V78.9M147.0 5.3V94.7M153.0 8.7V91.3M159.0 29.0V71.0M165.0 32.8V67.2M171.0 21.1V78.9M177.0 24.8V75.2M183.0 36.2V63.8M189.0 43.4V56.6M195.0 41.8V58.2M201.0 35.5V64.5M207.0 33.7V66.3M213.0 40.6V59.4M219.0 38.8V61.2M225.0 33.2V66.8M231.0 36.9V63.1M237.0 48.0V52.0" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
                      </svg>
                    </div>
                    <p>What you sell next</p>
                    <span className="u-btn go">See the offer</span>
                  </div>
                </li>
              </ol>
            </div>
          </li>
        </ul>
        <div className="reason" id="why-now" data-section="">
          <h3>Why start the trial now</h3>
          <p>Your community, course, signup page, and follow-up all run on one login, so you stop paying a separate app for each.</p>
        </div>
      </div>
    </section>
  );
}
