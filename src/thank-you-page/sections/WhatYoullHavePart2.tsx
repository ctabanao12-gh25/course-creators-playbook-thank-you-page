import { Icon } from './Icon';

export function WhatYoullHavePart2() {
  return (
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
  );
}
