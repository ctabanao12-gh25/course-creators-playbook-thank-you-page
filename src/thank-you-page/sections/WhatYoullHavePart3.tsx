import { Icon } from './Icon';

export function WhatYoullHavePart3() {
  return (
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
  );
}
