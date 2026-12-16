import type React from 'react';
import { WhatYoullHavePart1 } from './WhatYoullHavePart1';
import { WhatYoullHavePart3 } from './WhatYoullHavePart3';
import { Icon } from './Icon';
import { WhatYoullHavePart2 } from './WhatYoullHavePart2';

export function WhatYoullHave() {
  return (
    <section className="section ecosystem" id="running" data-section="">
      <div className="wrap">
        <h2>
          {"What you’ll have running by "}
          <span className="nb">lesson 10</span>
        </h2>
        <ul className="bento">
          <WhatYoullHavePart1 />
          <WhatYoullHavePart3 />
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
          <WhatYoullHavePart2 />
        </ul>
        <div className="reason" id="why-now" data-section="">
          <h3>Why start the trial now</h3>
          <p>Your community, course, signup page, and follow-up all run on one login, so you stop paying a separate app for each.</p>
        </div>
      </div>
    </section>
  );
}
