<div class="mt-6 md:mt-12"><a href="#api_documentation">
        <h2 id="api_documentation" class="text-2xl md:text-3xl">API Documentation</h2>
    </a>
    <div class="mt-2 md:mt-4">
        <p>The API endpoint <mark>/v1/forecast</mark> accepts a geographical coordinate, a list of
            weather variables and responds with a JSON hourly weather forecast for 7 days. Time always
            starts at 0:00 today and contains 168 hours. If <mark>&amp;forecast_days=16</mark> is set, up to 16 days of
            forecast can be returned. All URL parameters
            are listed below:</p>
        <div class="-mx-6 overflow-auto md:ml-0 lg:mx-0">
            <table
                class="[&amp;_tr]:border-border mx-6 mt-2 w-full min-w-[1260px] caption-bottom text-left md:mt-4 md:ml-0 lg:mx-0 [&amp;_td]:px-1 [&amp;_td]:py-2 [&amp;_th]:py-2 [&amp;_th]:pr-2 [&amp;_tr]:border-b">
                <thead>
                    <tr>
                        <th scope="col">Parameter</th>
                        <th scope="col">Format</th>
                        <th scope="col">Required</th>
                        <th scope="col">Default</th>
                        <th scope="col">Description</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="row">latitude, longitude</th>
                        <td>Floating point</td>
                        <td>Yes</td>
                        <td></td>
                        <td>Geographical WGS84 coordinates of the location. Multiple coordinates can be comma
                            separated. E.g. <mark>&amp;latitude=52.52,48.85&amp;longitude=13.41,2.35</mark>. To return
                            data for multiple locations the JSON output changes to a list of structures. CSV and
                            XLSX formats add a column <mark>location_id</mark>. For North and South America
                            locations use negative longitudes, because they lie west of Greenwich.</td>
                    </tr>
                    <tr>
                        <th scope="row">elevation</th>
                        <td>Floating point</td>
                        <td>No</td>
                        <td></td>
                        <td>The elevation used for statistical downscaling. Per default, a <a
                                class="text-link underline"
                                href="https://openmeteo.substack.com/p/improving-weather-forecasts-with"
                                title="Elevation based grid-cell selection explained">90 meter digital elevation model
                                is used</a>. You can manually set the elevation to correctly match mountain peaks. If
                            <mark>&amp;elevation=nan</mark> is specified, downscaling will be disabled and the API uses
                            the average grid-cell height. For multiple locations, elevation can also be comma separated.
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">hourly</th>
                        <td>String array</td>
                        <td>No</td>
                        <td></td>
                        <td>A list of weather variables which should be returned. Values can be comma separated,
                            or multiple <mark>&amp;hourly=</mark> parameter in the URL can be used.</td>
                    </tr>
                    <tr>
                        <th scope="row">daily</th>
                        <td>String array</td>
                        <td>No</td>
                        <td></td>
                        <td>A list of daily weather variable aggregations which should be returned. Values can be
                            comma separated, or multiple <mark>&amp;daily=</mark> parameter in the URL can be used. If
                            daily weather variables are specified, parameter <mark>timezone</mark> is required.</td>
                    </tr>
                    <tr>
                        <th scope="row">current</th>
                        <td>String array</td>
                        <td>No</td>
                        <td></td>
                        <td>A list of weather variables to get current conditions.</td>
                    </tr>
                    <tr>
                        <th scope="row">temperature_unit</th>
                        <td>String</td>
                        <td>No</td>
                        <td><mark>celsius</mark></td>
                        <td>If <mark>fahrenheit</mark> is set, all temperature values are converted to Fahrenheit.</td>
                    </tr>
                    <tr>
                        <th scope="row">wind_speed_unit</th>
                        <td>String</td>
                        <td>No</td>
                        <td><mark>kmh</mark></td>
                        <td>Other wind speed speed units: <mark>ms</mark>, <mark>mph</mark> and <mark>kn</mark></td>
                    </tr>
                    <tr>
                        <th scope="row">precipitation_unit</th>
                        <td>String</td>
                        <td>No</td>
                        <td><mark>mm</mark></td>
                        <td>Other precipitation amount units: <mark>inch</mark></td>
                    </tr>
                    <tr>
                        <th scope="row">timeformat</th>
                        <td>String</td>
                        <td>No</td>
                        <td><mark>iso8601</mark></td>
                        <td>If format <mark>unixtime</mark> is selected, all time values are returned in UNIX
                            epoch time in seconds. Please note that all timestamp are in GMT+0! For daily values
                            with unix timestamps, please apply <mark>utc_offset_seconds</mark> again to get the correct
                            date.</td>
                    </tr>
                    <tr>
                        <th scope="row">timezone</th>
                        <td>String</td>
                        <td>No</td>
                        <td><mark>GMT</mark></td>
                        <td>If <mark>timezone</mark> is set, all timestamps are returned as local-time and data
                            is returned starting at 00:00 local-time. Any time zone name from the <a
                                class="text-link underline"
                                href="https://en.wikipedia.org/wiki/List_of_tz_database_time_zones" target="_blank">time
                                zone database</a> is supported. If <mark>auto</mark> is set as a time zone, the
                            coordinates will be automatically
                            resolved to the local time zone. For multiple coordinates, a comma separated list of
                            timezones
                            can be specified.</td>
                    </tr>
                    <tr>
                        <th scope="row">past_days</th>
                        <td>Integer (0-92)</td>
                        <td>No</td>
                        <td><mark>0</mark></td>
                        <td>If <mark>past_days</mark> is set, yesterday or the day before yesterday data are also
                            returned.</td>
                    </tr>
                    <tr>
                        <th scope="row">forecast_days</th>
                        <td>Integer (0-16)</td>
                        <td>No</td>
                        <td><mark>7</mark></td>
                        <td>Per default, only 7 days are returned. Up to 16 days of forecast are possible.</td>
                    </tr>
                    <tr>
                        <th scope="row">forecast_hours<br>forecast_minutely_15<br>past_hours<br>past_minutely_15</th>
                        <td>Integer (&gt;0)</td>
                        <td>No</td>
                        <td></td>
                        <td>Similar to forecast_days, the number of timesteps of hourly and 15-minutely data can
                            controlled. Instead of using the current day as a reference, the current hour or the
                            current 15-minute time-step is used.</td>
                    </tr>
                    <tr>
                        <th scope="row">start_date<br>end_date</th>
                        <td>String (yyyy-mm-dd)</td>
                        <td>No</td>
                        <td></td>
                        <td>The time interval to get weather data. A day must be specified as an ISO8601 date
                            (e.g. <mark>2022-06-30</mark>).</td>
                    </tr>
                    <tr>
                        <th scope="row">start_hour<br>end_hour<br>start_minutely_15<br>end_minutely_15</th>
                        <td>String (yyyy-mm-ddThh:mm)</td>
                        <td>No</td>
                        <td></td>
                        <td>The time interval to get weather data for hourly or 15 minutely data. Time must be
                            specified as an ISO8601 date (e.g. <mark>2022-06-30T12:00</mark>).</td>
                    </tr>
                    <tr>
                        <th scope="row">models</th>
                        <td>String array</td>
                        <td>No</td>
                        <td><mark>auto</mark></td>
                        <td>Manually select one or more weather models. Per default, the best suitable weather
                            models will be combined.</td>
                    </tr>
                    <tr>
                        <th scope="row">cell_selection</th>
                        <td>String</td>
                        <td>No</td>
                        <td><mark>land</mark></td>
                        <td>Set a preference how grid-cells are selected. The default <mark>land</mark> finds a
                            suitable grid-cell on land with <a class="text-link underline"
                                href="https://openmeteo.substack.com/p/improving-weather-forecasts-with"
                                title="Elevation based grid-cell selection explained">similar elevation to the requested
                                coordinates using a 90-meter digital elevation
                                model</a>. <mark>sea</mark> prefers grid-cells on sea. <mark>nearest</mark> selects the
                            nearest possible
                            grid-cell.</td>
                    </tr>
                    <tr>
                        <th scope="row">apikey</th>
                        <td>String</td>
                        <td>No</td>
                        <td></td>
                        <td>Only required to commercial use to access reserved API resources for customers. The
                            server URL requires the prefix <mark>customer-</mark>. See <a class="text-link underline"
                                href="/en/pricing"
                                title="Pricing information to use the weather API commercially">pricing</a> for more
                            information.</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <p class="text-muted-foreground mt-2">Additional optional URL parameters will be added. For API stability, no
            required parameters
            will be added in the future!</p>
    </div>
</div>

---

<div class="mt-6 md:mt-12"><a href="#hourly_parameter_definition">
        <h3 id="hourly_parameter_definition" class="text-xl md:text-2xl">Hourly Parameter Definition</h3>
    </a>
    <div class="mt-2 md:mt-4">
        <p>The parameter <mark>&amp;hourly=</mark> accepts the following values. Most weather variables are given
            as an instantaneous value for the indicated hour. Some variables like precipitation are calculated
            from the preceding hour as an average or sum.</p>
        <div class="-mx-6 overflow-auto md:ml-0 lg:mx-0">
            <table
                class="[&amp;_tr]:border-border mx-6 mt-2 w-full min-w-[1060px] caption-bottom text-left md:mt-4 md:ml-0 lg:mx-0 [&amp;_td]:px-1 [&amp;_td]:py-2 [&amp;_th]:py-2 [&amp;_th]:pr-2 [&amp;_tr]:border-b">
                <thead>
                    <tr>
                        <th scope="col">Variable</th>
                        <th scope="col">Valid time</th>
                        <th scope="col">Unit</th>
                        <th scope="col">Description</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="row">temperature_2m</th>
                        <td>Instant</td>
                        <td>°C (°F)</td>
                        <td>Air temperature at 2 meters above ground</td>
                    </tr>
                    <tr>
                        <th scope="row">relative_humidity_2m</th>
                        <td>Instant</td>
                        <td>%</td>
                        <td>Relative humidity at 2 meters above ground</td>
                    </tr>
                    <tr>
                        <th scope="row">dew_point_2m</th>
                        <td>Instant</td>
                        <td>°C (°F)</td>
                        <td>Dew point temperature at 2 meters above ground</td>
                    </tr>
                    <tr>
                        <th scope="row">apparent_temperature</th>
                        <td>Instant</td>
                        <td>°C (°F)</td>
                        <td>Apparent temperature is the perceived feels-like temperature combining wind chill
                            factor, relative humidity and solar radiation</td>
                    </tr>
                    <tr>
                        <th scope="row">pressure_msl<br>surface_pressure</th>
                        <td>Instant</td>
                        <td>hPa</td>
                        <td>Atmospheric air pressure reduced to mean sea level (msl) or pressure at surface.
                            Typically pressure on mean sea level is used in meteorology. Surface pressure gets
                            lower with increasing elevation.</td>
                    </tr>
                    <tr>
                        <th scope="row">cloud_cover</th>
                        <td>Instant</td>
                        <td>%</td>
                        <td>Total cloud cover as an area fraction</td>
                    </tr>
                    <tr>
                        <th scope="row">cloud_cover_low</th>
                        <td>Instant</td>
                        <td>%</td>
                        <td>Low level clouds and fog up to 3 km altitude</td>
                    </tr>
                    <tr>
                        <th scope="row">cloud_cover_mid</th>
                        <td>Instant</td>
                        <td>%</td>
                        <td>Mid level clouds from 3 to 8 km altitude</td>
                    </tr>
                    <tr>
                        <th scope="row">cloud_cover_high</th>
                        <td>Instant</td>
                        <td>%</td>
                        <td>High level clouds from 8 km altitude</td>
                    </tr>
                    <tr>
                        <th scope="row">wind_speed_10m<br>wind_speed_80m<br>wind_speed_120m<br>wind_speed_180m</th>
                        <td>Instant</td>
                        <td>km/h (mph, m/s, knots)</td>
                        <td>Wind speed at 10, 80, 120 or 180 meters above ground. Wind speed on 10 meters is the
                            standard level.</td>
                    </tr>
                    <tr>
                        <th scope="row">
                            wind_direction_10m<br>wind_direction_80m<br>wind_direction_120m<br>wind_direction_180m</th>
                        <td>Instant</td>
                        <td>°</td>
                        <td>Wind direction at 10, 80, 120 or 180 meters above ground</td>
                    </tr>
                    <tr>
                        <th scope="row">wind_gusts_10m</th>
                        <td>Preceding hour max</td>
                        <td>km/h (mph, m/s, knots)</td>
                        <td>Gusts at 10 meters above ground as a maximum of the preceding hour</td>
                    </tr>
                    <tr>
                        <th scope="row">shortwave_radiation</th>
                        <td>Preceding hour mean</td>
                        <td>W/m²</td>
                        <td>Shortwave solar radiation as average of the preceding hour. This is equal to the
                            total global horizontal irradiation</td>
                    </tr>
                    <tr>
                        <th scope="row">direct_radiation<br>direct_normal_irradiance</th>
                        <td>Preceding hour mean</td>
                        <td>W/m²</td>
                        <td>Direct solar radiation as average of the preceding hour on the horizontal plane and
                            the normal plane (perpendicular to the sun)</td>
                    </tr>
                    <tr>
                        <th scope="row">diffuse_radiation</th>
                        <td>Preceding hour mean</td>
                        <td>W/m²</td>
                        <td>Diffuse solar radiation as average of the preceding hour</td>
                    </tr>
                    <tr>
                        <th scope="row">global_tilted_irradiance</th>
                        <td>Preceding hour mean</td>
                        <td>W/m²</td>
                        <td>Total radiation received on a tilted pane as average of the preceding hour. The
                            calculation is assuming a fixed albedo of 20% and in isotropic sky. Please specify
                            tilt and azimuth parameter. Tilt ranges from 0° to 90° and is typically around 45°.
                            Azimuth should be close to 0° (0° south, -90° east, 90° west, ±180 north). If azimuth
                            is set to "nan", the calculation assumes a vertical tracker (east-west). If tilt is
                            set to "nan", it is assumed that the panel has a horizontal tracker (up-down). If both
                            are set to "nan", a bi-axial tracker is assumed.</td>
                    </tr>
                    <tr>
                        <th scope="row">vapour_pressure_deficit</th>
                        <td>Instant</td>
                        <td>kPa</td>
                        <td>Vapour Pressure Deficit (VPD) in kilopascal (kPa). For high VPD (&gt;1.6), water
                            transpiration of plants increases. For low VPD (&lt;0.4), transpiration decreases</td>
                    </tr>
                    <tr>
                        <th scope="row">cape</th>
                        <td>Instant</td>
                        <td>J/kg</td>
                        <td>Convective available potential energy. See <a class="text-link underline"
                                href="https://en.wikipedia.org/wiki/Convective_available_potential_energy"
                                target="_blank">Wikipedia</a>.</td>
                    </tr>
                    <tr>
                        <th scope="row">evapotranspiration</th>
                        <td>Preceding hour sum</td>
                        <td>mm (inch)</td>
                        <td>Evapotranspration from land surface and plants that weather models assumes for this
                            location. Available soil water is considered. 1 mm evapotranspiration per hour equals
                            1 liter of water per spare meter.</td>
                    </tr>
                    <tr>
                        <th scope="row">et0_fao_evapotranspiration</th>
                        <td>Preceding hour sum</td>
                        <td>mm (inch)</td>
                        <td>ET₀ Reference Evapotranspiration of a well watered grass field. Based on <a
                                class="text-link underline" href="https://www.fao.org/3/x0490e/x0490e04.htm"
                                target="_blank">FAO-56 Penman-Monteith equations</a> ET₀ is calculated from temperature,
                            wind speed, humidity and solar radiation. Unlimited
                            soil water is assumed. ET₀ is commonly used to estimate the required irrigation for plants.
                        </td>
                    </tr>
                    <tr>
                        <th scope="row">precipitation</th>
                        <td>Preceding hour sum</td>
                        <td>mm (inch)</td>
                        <td>Total precipitation (rain, showers, snow) sum of the preceding hour</td>
                    </tr>
                    <tr>
                        <th scope="row">snowfall</th>
                        <td>Preceding hour sum</td>
                        <td>cm (inch)</td>
                        <td>Snowfall amount of the preceding hour in centimeters. For the water equivalent in
                            millimeter, divide by 7. E.g. 7 cm snow = 10 mm precipitation water equivalent</td>
                    </tr>
                    <tr>
                        <th scope="row">precipitation_probability</th>
                        <td>Preceding hour probability</td>
                        <td>%</td>
                        <td>Probability of precipitation with more than 0.1 mm of the preceding hour. Probability
                            is based on ensemble weather models with 0.25° (~27 km) resolution. 30 different
                            simulations are computed to better represent future weather conditions.</td>
                    </tr>
                    <tr>
                        <th scope="row">rain</th>
                        <td>Preceding hour sum</td>
                        <td>mm (inch)</td>
                        <td>Rain from large scale weather systems of the preceding hour in millimeter</td>
                    </tr>
                    <tr>
                        <th scope="row">showers</th>
                        <td>Preceding hour sum</td>
                        <td>mm (inch)</td>
                        <td>Showers from convective precipitation in millimeters from the preceding hour</td>
                    </tr>
                    <tr>
                        <th scope="row">weather_code</th>
                        <td>Instant</td>
                        <td>WMO code</td>
                        <td>Weather condition as a numeric code. Follow WMO weather interpretation codes. See
                            table below for details.</td>
                    </tr>
                    <tr>
                        <th scope="row">snow_depth</th>
                        <td>Instant</td>
                        <td>meters</td>
                        <td>Snow depth on the ground</td>
                    </tr>
                    <tr>
                        <th scope="row">freezing_level_height</th>
                        <td>Instant</td>
                        <td>meters</td>
                        <td>Altitude above sea level of the 0°C level</td>
                    </tr>
                    <tr>
                        <th scope="row">visibility</th>
                        <td>Instant</td>
                        <td>meters</td>
                        <td>Viewing distance in meters. Influenced by low clouds, humidity and aerosols.</td>
                    </tr>
                    <tr>
                        <th scope="row">
                            soil_temperature_0cm<br>soil_temperature_6cm<br>soil_temperature_18cm<br>soil_temperature_54cm
                        </th>
                        <td>Instant</td>
                        <td>°C (°F)</td>
                        <td>Temperature in the soil at 0, 6, 18 and 54 cm depths. 0 cm is the surface temperature
                            on land or water surface temperature on water.</td>
                    </tr>
                    <tr>
                        <th scope="row">
                            soil_moisture_0_to_1cm<br>soil_moisture_1_to_3cm<br>soil_moisture_3_to_9cm<br>soil_moisture_9_to_27cm<br>soil_moisture_27_to_81cm
                        </th>
                        <td>Instant</td>
                        <td>m³/m³</td>
                        <td>Average soil water content as volumetric mixing ratio at 0-1, 1-3, 3-9, 9-27 and
                            27-81 cm depths.</td>
                    </tr>
                    <tr>
                        <th scope="row">is_day</th>
                        <td>Instant</td>
                        <td>Dimensionless</td>
                        <td><mark>1</mark> if the current time step has daylight, <mark>0</mark> at night.</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</div>

---

<div class="mt-6 md:mt-12"><a href="#15_minutely_parameter_definition">
        <h3 id="15_minutely_parameter_definition" class="text-xl md:text-2xl">15-Minutely Parameter Definition</h3>
    </a>
    <div class="mt-2 md:mt-4">
        <p>The parameter <mark>&amp;minutely_15=</mark> can be used to get 15-minutely data. This data is based
            on NOAA HRRR model for North America and DWD ICON-D2 and Météo-France AROME model for Central Europe.
            If 15-minutely data is requested for other regions data is interpolated from 1-hourly to 15-minutely.</p>
        <p>15-minutely data can be requested for other weather variables that are available for hourly
            data, but will use interpolation.</p>
        <div class="-mx-6 overflow-auto md:ml-0 lg:mx-0">
            <table
                class="[&amp;_tr]:border-border mx-6 mt-2 w-full min-w-[840px] caption-bottom text-left md:mt-4 md:ml-0 lg:mx-0 [&amp;_td]:px-1 [&amp;_td]:py-2 [&amp;_th]:py-2 [&amp;_th]:pr-2 [&amp;_tr]:border-b">
                <thead>
                    <tr>
                        <th scope="col">Variable</th>
                        <th scope="col">Valid time</th>
                        <th scope="col">Unit</th>
                        <th scope="col">HRRR</th>
                        <th scope="col">ICON-D2</th>
                        <th scope="col">AROME</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="row">temperature_2m</th>
                        <td>Instant</td>
                        <td>°C (°F)</td>
                        <td>x</td>
                        <td></td>
                        <td>x</td>
                    </tr>
                    <tr>
                        <th scope="row">relative_humidity_2m</th>
                        <td>Instant</td>
                        <td>%</td>
                        <td>x</td>
                        <td></td>
                        <td>x</td>
                    </tr>
                    <tr>
                        <th scope="row">dew_point_2m</th>
                        <td>Instant</td>
                        <td>°C (°F)</td>
                        <td>x</td>
                        <td></td>
                        <td>x</td>
                    </tr>
                    <tr>
                        <th scope="row">apparent_temperature</th>
                        <td>Instant</td>
                        <td>°C (°F)</td>
                        <td>x</td>
                        <td></td>
                        <td>x</td>
                    </tr>
                    <tr>
                        <th scope="row">shortwave_radiation</th>
                        <td>Preceding 15 minutes mean</td>
                        <td>W/m²</td>
                        <td>x</td>
                        <td>x</td>
                        <td></td>
                    </tr>
                    <tr>
                        <th scope="row">direct_radiation<br>direct_normal_irradiance</th>
                        <td>Preceding 15 minutes mean</td>
                        <td>W/m²</td>
                        <td>x</td>
                        <td>x</td>
                        <td></td>
                    </tr>
                    <tr>
                        <th scope="row">global_tilted_irradiance<br>global_tilted_irradiance_instant</th>
                        <td>Preceding 15 minutes mean</td>
                        <td>W/m²</td>
                        <td>x</td>
                        <td>x</td>
                        <td></td>
                    </tr>
                    <tr>
                        <th scope="row">diffuse_radiation</th>
                        <td>Preceding 15 minutes mean</td>
                        <td>W/m²</td>
                        <td>x</td>
                        <td>x</td>
                        <td></td>
                    </tr>
                    <tr>
                        <th scope="row">sunshine_duration</th>
                        <td>Preceding 15 minutes sum</td>
                        <td>seconds</td>
                        <td>x</td>
                        <td>x</td>
                        <td></td>
                    </tr>
                    <tr>
                        <th scope="row">lightning_potential</th>
                        <td>Instant</td>
                        <td>J/kg</td>
                        <td></td>
                        <td>x</td>
                        <td></td>
                    </tr>
                    <tr>
                        <th scope="row">precipitation</th>
                        <td>Preceding 15 minutes sum</td>
                        <td>mm (inch)</td>
                        <td>x</td>
                        <td>x</td>
                        <td>x</td>
                    </tr>
                    <tr>
                        <th scope="row">snowfall</th>
                        <td>Preceding 15 minutes sum</td>
                        <td>cm (inch)</td>
                        <td>x</td>
                        <td>x</td>
                        <td>x</td>
                    </tr>
                    <tr>
                        <th scope="row">rain</th>
                        <td>Preceding 15 minutes sum</td>
                        <td>mm (inch)</td>
                        <td>x</td>
                        <td>x</td>
                        <td>x</td>
                    </tr>
                    <tr>
                        <th scope="row">showers</th>
                        <td>Preceding 15 minutes sum</td>
                        <td>mm (inch)</td>
                        <td></td>
                        <td>x</td>
                        <td></td>
                    </tr>
                    <tr>
                        <th scope="row">snowfall_height</th>
                        <td>Instant</td>
                        <td>meters</td>
                        <td></td>
                        <td>x</td>
                        <td></td>
                    </tr>
                    <tr>
                        <th scope="row">freezing_level_height</th>
                        <td>Instant</td>
                        <td>meters</td>
                        <td></td>
                        <td>x</td>
                        <td></td>
                    </tr>
                    <tr>
                        <th scope="row">cape</th>
                        <td>Instant</td>
                        <td>J/kg</td>
                        <td>x</td>
                        <td>x</td>
                        <td>x</td>
                    </tr>
                    <tr>
                        <th scope="row">wind_speed_10m<br>wind_speed_80m</th>
                        <td>Instant</td>
                        <td>km/h (mph, m/s, knots)</td>
                        <td>x</td>
                        <td></td>
                        <td>x</td>
                    </tr>
                    <tr>
                        <th scope="row">wind_direction_10m<br>wind_direction_80m<br></th>
                        <td>Instant</td>
                        <td>°</td>
                        <td>x</td>
                        <td></td>
                        <td>x</td>
                    </tr>
                    <tr>
                        <th scope="row">wind_gusts_10m</th>
                        <td>Preceding 15 min max</td>
                        <td>km/h (mph, m/s, knots)</td>
                        <td>x</td>
                        <td></td>
                        <td></td>
                    </tr>
                    <tr>
                        <th scope="row">visibility</th>
                        <td>Instant</td>
                        <td>meters</td>
                        <td>x</td>
                        <td></td>
                        <td>x</td>
                    </tr>
                    <tr>
                        <th scope="row">weather_code</th>
                        <td>Instant</td>
                        <td>WMO code</td>
                        <td>x</td>
                        <td>x</td>
                        <td></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</div>

---

<div class="mt-6 md:mt-12"><a href="#pressure_level_variables">
        <h3 id="pressure_level_variables" class="text-xl md:text-2xl">Pressure Level Variables</h3>
    </a>
    <div class="mt-2 md:mt-4">
        <p>Pressure level variables do not have fixed altitudes. Altitude varies with atmospheric
            pressure. 1000 hPa is roughly between 60 and 160 meters above sea level. Estimated altitudes
            are given below. Altitudes are in meters above sea level (not above ground). For precise
            altitudes, <mark>geopotential_height</mark> can be used.</p>
        <div class="-mx-6 overflow-auto md:ml-0 lg:mx-0">
            <table
                class="mx-6 mt-2 caption-bottom md:ml-0 lg:mx-0 min-w-[1250px] w-full text-left [&amp;_td]:px-1 [&amp;_td]:py-2 [&amp;_th]:py-2 [&amp;_th]:pr-2 [&amp;_tr]:border-b">
                <tbody>
                    <tr>
                        <th>Level (hPa)</th><!--[-->
                        <td>1000</td>
                        <td>975</td>
                        <td>950</td>
                        <td>925</td>
                        <td>900</td>
                        <td>850</td>
                        <td>800</td>
                        <td>700</td>
                        <td>600</td>
                        <td>500</td>
                        <td>400</td>
                        <td>300</td>
                        <td>250</td>
                        <td>200</td>
                        <td>150</td>
                        <td>100</td>
                        <td>70</td>
                        <td>50</td>
                        <td>30</td><!--]-->
                    </tr>
                    <tr>
                        <th>Altitude</th><!--[-->
                        <td>110 m</td>
                        <td>320 m</td>
                        <td>500 m</td>
                        <td>800 m</td>
                        <td>1000 m</td>
                        <td>1500 m</td>
                        <td>1900 m</td>
                        <td>3 km</td>
                        <td>4.2 km</td>
                        <td>5.6 km</td>
                        <td>7.2 km</td>
                        <td>9.2 km</td>
                        <td>10.4 km</td>
                        <td>11.8 km</td>
                        <td>13.5 km</td>
                        <td>15.8 km</td>
                        <td>17.7 km</td>
                        <td>19.3 km</td>
                        <td>22 km</td><!--]-->
                    </tr>
                </tbody>
            </table>
        </div><!---->
        <p class="text-muted-foreground mt-2">All pressure levels have valid times of the indicated hour (instant).</p>
        <div class="-mx-6 overflow-auto md:ml-0 lg:mx-0">
            <table
                class="[&amp;_tr]:border-border mx-6 mt-2 w-full min-w-[1040px] caption-bottom text-left md:mt-4 md:ml-0 lg:mx-0 [&amp;_td]:px-1 [&amp;_td]:py-2 [&amp;_th]:py-2 [&amp;_th]:pr-2 [&amp;_tr]:border-b">
                <thead>
                    <tr>
                        <th scope="col">Variable</th>
                        <th scope="col">Unit</th>
                        <th scope="col">Description</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="row">temperature_1000hPa<br>temperature_975hPa, ...</th>
                        <td>°C (°F)</td>
                        <td>Air temperature at the specified pressure level. Air temperatures decrease linearly
                            with pressure.</td>
                    </tr>
                    <tr>
                        <th scope="row">relative_humidity_1000hPa<br>relative_humidity_975hPa, ...</th>
                        <td>%</td>
                        <td>Relative humidity at the specified pressure level.</td>
                    </tr>
                    <tr>
                        <th scope="row">dew_point_1000hPa<br>dew_point_975hPa, ...</th>
                        <td>°C (°F)</td>
                        <td>Dew point temperature at the specified pressure level.</td>
                    </tr>
                    <tr>
                        <th scope="row">cloud_cover_1000hPa<br>cloud_cover_975hPa, ...</th>
                        <td>%</td>
                        <td>Cloud cover at the specified pressure level. Cloud cover is approximated based on
                            relative humidity using <a class="text-link underline"
                                href="https://www.ecmwf.int/sites/default/files/elibrary/2005/16958-parametrization-cloud-cover.pdf"
                                target="_blank">Sundqvist et al. (1989)</a>. It may not match perfectly with low, mid
                            and high cloud cover variables.</td>
                    </tr>
                    <tr>
                        <th scope="row">wind_speed_1000hPa<br>wind_speed_975hPa, ...</th>
                        <td>km/h (mph, m/s, knots)</td>
                        <td>Wind speed at the specified pressure level.</td>
                    </tr>
                    <tr>
                        <th scope="row">wind_direction_1000hPa<br>wind_direction_975hPa, ...</th>
                        <td>°</td>
                        <td>Wind direction at the specified pressure level.</td>
                    </tr>
                    <tr>
                        <th scope="row">geopotential_height_1000hPa<br>geopotential_height_975hPa, ...</th>
                        <td>meter</td>
                        <td>Geopotential height at the specified pressure level. This can be used to get the
                            correct altitude in meter above sea level of each pressure level. Be carefull not to
                            mistake it with altitude above ground.</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</div>

---

<div class="mt-6 md:mt-12"><a href="#daily_parameter_definition">
        <h3 id="daily_parameter_definition" class="text-xl md:text-2xl">Daily Parameter Definition</h3>
    </a>
    <div class="mt-2 md:mt-4">
        <p>Aggregations are a simple 24 hour aggregation from hourly values. The parameter <mark>&amp;daily=</mark>
            accepts the following values:</p>
        <div class="-mx-6 overflow-auto md:ml-0 lg:mx-0">
            <table
                class="[&amp;_tr]:border-border mx-6 mt-2 w-full min-w-[1040px] caption-bottom text-left md:mt-4 md:ml-0 lg:mx-0 [&amp;_td]:px-1 [&amp;_td]:py-2 [&amp;_th]:py-2 [&amp;_tr]:border-b">
                <thead>
                    <tr>
                        <th scope="col">Variable</th>
                        <th scope="col">Unit</th>
                        <th scope="col">Description</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="row">temperature_2m_max<br><span
                                class="additional">temperature_2m_mean</span><br>temperature_2m_min</th>
                        <td>°C (°F)</td>
                        <td>Maximum and minimum daily air temperature at 2 meters above ground</td>
                    </tr>
                    <tr>
                        <th scope="row">
                            apparent_temperature_max<br>apparent_temperature_mean<br>apparent_temperature_min</th>
                        <td>°C (°F)</td>
                        <td>Maximum and minimum daily apparent temperature</td>
                    </tr>
                    <tr>
                        <th scope="row">precipitation_sum</th>
                        <td>mm</td>
                        <td>Sum of daily precipitation (including rain, showers and snowfall)</td>
                    </tr>
                    <tr>
                        <th scope="row">rain_sum</th>
                        <td>mm</td>
                        <td>Sum of daily rain</td>
                    </tr>
                    <tr>
                        <th scope="row">showers_sum</th>
                        <td>mm</td>
                        <td>Sum of daily showers</td>
                    </tr>
                    <tr>
                        <th scope="row">snowfall_sum</th>
                        <td>cm</td>
                        <td>Sum of daily snowfall</td>
                    </tr>
                    <tr>
                        <th scope="row">precipitation_hours</th>
                        <td>hours</td>
                        <td>The number of hours with rain</td>
                    </tr>
                    <tr>
                        <th scope="row">
                            precipitation_probability_max<br>precipitation_probability_mean<br>precipitation_probability_min
                        </th>
                        <td>%</td>
                        <td>Probability of precipitation</td>
                    </tr>
                    <tr>
                        <th scope="row">weather_code</th>
                        <td>WMO code</td>
                        <td>The most severe weather condition on a given day</td>
                    </tr>
                    <tr>
                        <th scope="row">sunrise<br>sunset</th>
                        <td>iso8601</td>
                        <td>Sun rise and set times</td>
                    </tr>
                    <tr>
                        <th scope="row">sunshine_duration</th>
                        <td>seconds</td>
                        <td>The number of seconds of sunshine per day is determined by calculating direct
                            normalized irradiance exceeding 120 W/m², following the WMO definition. Sunshine
                            duration will consistently be less than daylight duration due to dawn and dusk.</td>
                    </tr>
                    <tr>
                        <th scope="row">daylight_duration</th>
                        <td>seconds</td>
                        <td>Number of seconds of daylight per day</td>
                    </tr>
                    <tr>
                        <th scope="row">wind_speed_10m_max<br>wind_gusts_10m_max</th>
                        <td>km/h (mph, m/s, knots)</td>
                        <td>Maximum wind speed and gusts on a day</td>
                    </tr>
                    <tr>
                        <th scope="row">wind_direction_10m_dominant</th>
                        <td>°</td>
                        <td>Dominant wind direction</td>
                    </tr>
                    <tr>
                        <th scope="row">shortwave_radiation_sum</th>
                        <td>MJ/m²</td>
                        <td>The sum of solar radiation on a given day in Megajoules</td>
                    </tr>
                    <tr>
                        <th scope="row">et0_fao_evapotranspiration</th>
                        <td>mm</td>
                        <td>Daily sum of ET₀ Reference Evapotranspiration of a well watered grass field</td>
                    </tr>
                    <tr>
                        <th scope="row">uv_index_max<br>uv_index_clear_sky_max</th>
                        <td>Index</td>
                        <td>Daily maximum in UV Index starting from 0. <mark>uv_index_clear_sky_max</mark> assumes cloud
                            free conditions. Please follow the <a class="text-link underline"
                                href="https://www.who.int/news-room/questions-and-answers/item/radiation-the-ultraviolet-(uv)-index">official
                                WMO guidelines</a> for ultraviolet index.</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</div>

---

<div class="mt-6 md:mt-12"><a href="#json_return_object">
        <h3 id="json_return_object" class="text-xl md:text-2xl">JSON Return Object</h3>
    </a>
    <div class="mt-2 md:mt-4">
        <p>On success a JSON object will be returned.</p>
        <div
            class="pregenerated-code code-numbered -mx-6 mt-2 overflow-auto rounded-lg bg-[#FAFAFA] md:mt-4 md:ml-0 lg:mx-0 dark:bg-[#212121]">
            <!---->
            <pre class="shiki shiki-themes material-theme-lighter material-theme-darker"
                style="background-color:#FAFAFA;--shiki-dark-bg:#212121;color:#90A4AE;--shiki-dark:#EEFFFF"
                tabindex="0"><code><span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">{</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    "</span><span style="color:#9C3EDA;--shiki-dark:#C792EA">latitude</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 52.52</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    "</span><span style="color:#9C3EDA;--shiki-dark:#C792EA">longitude</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 13.419</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    "</span><span style="color:#9C3EDA;--shiki-dark:#C792EA">elevation</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 44.812</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    "</span><span style="color:#9C3EDA;--shiki-dark:#C792EA">generationtime_ms</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 2.2119</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    "</span><span style="color:#9C3EDA;--shiki-dark:#C792EA">utc_offset_seconds</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 0</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    "</span><span style="color:#9C3EDA;--shiki-dark:#C792EA">timezone</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#39ADB5;--shiki-dark:#89DDFF"> "</span><span style="color:#91B859;--shiki-dark:#C3E88D">Europe/Berlin</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    "</span><span style="color:#9C3EDA;--shiki-dark:#C792EA">timezone_abbreviation</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#39ADB5;--shiki-dark:#89DDFF"> "</span><span style="color:#91B859;--shiki-dark:#C3E88D">CEST</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    "</span><span style="color:#9C3EDA;--shiki-dark:#C792EA">hourly</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#39ADB5;--shiki-dark:#89DDFF"> {</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">        "</span><span style="color:#E2931D;--shiki-dark:#FFCB6B">time</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#39ADB5;--shiki-dark:#89DDFF"> [</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#91B859;--shiki-dark:#C3E88D">2022-07-01T00:00</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span><span style="color:#39ADB5;--shiki-dark:#89DDFF"> "</span><span style="color:#91B859;--shiki-dark:#C3E88D">2022-07-01T01:00</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span><span style="color:#39ADB5;--shiki-dark:#89DDFF"> "</span><span style="color:#91B859;--shiki-dark:#C3E88D">2022-07-01T02:00</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span><span style="color:#90A4AE;--shiki-dark:#EEFFFF"> ...</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">],</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">        "</span><span style="color:#E2931D;--shiki-dark:#FFCB6B">temperature_2m</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#39ADB5;--shiki-dark:#89DDFF"> [</span><span style="color:#F76D47;--shiki-dark:#F78C6C">13</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 12.7</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 12.7</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 12.5</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 12.5</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 12.8</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 13</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 12.9</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span><span style="color:#F76D47;--shiki-dark:#F78C6C"> 13.3</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">,</span><span style="color:#90A4AE;--shiki-dark:#EEFFFF"> ...</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">]</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    },</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    "</span><span style="color:#9C3EDA;--shiki-dark:#C792EA">hourly_units</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#39ADB5;--shiki-dark:#89DDFF"> {</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">        "</span><span style="color:#E2931D;--shiki-dark:#FFCB6B">temperature_2m</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#39ADB5;--shiki-dark:#89DDFF"> "</span><span style="color:#91B859;--shiki-dark:#C3E88D">°C</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    }</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">}</span></span></code></pre><!----><!---->
        </div>
        <div class="-mx-6 overflow-auto md:ml-0 lg:mx-0">
            <table
                class="[&amp;_tr]:border-border mx-6 mt-2 w-full min-w-[940px] caption-bottom text-left md:mt-4 md:ml-0 lg:mx-0 [&amp;_td]:px-1 [&amp;_td]:py-2 [&amp;_th]:py-2 [&amp;_th]:pr-2 [&amp;_tr]:border-b">
                <thead>
                    <tr>
                        <th scope="col">Parameter</th>
                        <th scope="col">Format</th>
                        <th scope="col">Description</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="row">latitude, longitude</th>
                        <td>Floating point</td>
                        <td>WGS84 of the center of the weather grid-cell which was used to generate this
                            forecast. This coordinate might be a few kilometres away from the requested
                            coordinate.</td>
                    </tr>
                    <tr>
                        <th scope="row">elevation</th>
                        <td>Floating point</td>
                        <td>The elevation from a 90 meter digital elevation model. This effects which grid-cell
                            is selected (see parameter <mark>cell_selection</mark>). Statistical downscaling is
                            used to adapt weather conditions for this elevation. This elevation can also be
                            controlled with the query parameter <mark>elevation</mark>. If
                            <mark>&amp;elevation=nan</mark> is specified, all downscaling is disabled and the averge
                            grid-cell
                            elevation is used.</td>
                    </tr>
                    <tr>
                        <th scope="row">generationtime_ms</th>
                        <td>Floating point</td>
                        <td>Generation time of the weather forecast in milliseconds. This is mainly used for
                            performance monitoring and improvements.</td>
                    </tr>
                    <tr>
                        <th scope="row">utc_offset_seconds</th>
                        <td>Integer</td>
                        <td>Applied timezone offset from the <mark>&amp;timezone=</mark> parameter.</td>
                    </tr>
                    <tr>
                        <th scope="row">timezone<br>timezone_abbreviation</th>
                        <td>String</td>
                        <td>Timezone identifier (e.g. <mark>Europe/Berlin</mark>) and abbreviation (e.g.
                            <mark>CEST</mark>)</td>
                    </tr>
                    <tr>
                        <th scope="row">current</th>
                        <td>Object</td>
                        <td>For every chosen current weather variable, the data is provided as a numeric value.
                            In addition, <mark>time</mark> specifies the moment at which the data is valid. The
                            <mark>interval</mark> represents the duration in seconds used for calculating
                            backward-looking
                            sums or averages. For instance, an interval of 900 seconds (15 minutes) means that
                            aggregated
                            metrics such as precipitation reflect the total from the previous 15 minutes.</td>
                    </tr>
                    <tr>
                        <th scope="row">hourly</th>
                        <td>Object</td>
                        <td>For each selected weather variable, data will be returned as a floating point array.
                            Additionally a <mark>time</mark> array will be returned with ISO8601 timestamps.</td>
                    </tr>
                    <tr>
                        <th scope="row">hourly_units</th>
                        <td>Object</td>
                        <td>For each selected weather variable, the unit will be listed here.</td>
                    </tr>
                    <tr>
                        <th scope="row">daily</th>
                        <td>Object</td>
                        <td>For each selected daily weather variable, data will be returned as a floating point
                            array. Additionally a <mark>time</mark> array will be returned with ISO8601 timestamps.</td>
                    </tr>
                    <tr>
                        <th scope="row">daily_units</th>
                        <td>Object</td>
                        <td>For each selected daily weather variable, the unit will be listed here.</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</div>

---

<div class="mt-6 md:mt-12"><a href="#errors">
        <h3 id="errors" class="text-xl md:text-2xl">Errors</h3>
    </a>
    <div class="mt-2 md:mt-4">
        <p>In case an error occurs, for example a URL parameter is not correctly specified, a JSON error
            object is returned with a HTTP 400 status code.</p>
        <div
            class="pregenerated-code -mx-6 mt-2 overflow-auto rounded-lg bg-[#FAFAFA] md:mt-4 md:ml-0 lg:mx-0 dark:bg-[#212121]">
            <!---->
            <pre class="shiki shiki-themes material-theme-lighter material-theme-darker"
                style="background-color:#FAFAFA;--shiki-dark-bg:#212121;color:#90A4AE;--shiki-dark:#EEFFFF"
                tabindex="0"><code><span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">{</span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    "</span><span style="color:#9C3EDA;--shiki-dark:#C792EA">error</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#39ADB5;--shiki-dark:#89DDFF"> true,</span><span style="color:#90A4AE;--shiki-dark:#EEFFFF"> </span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">    "</span><span style="color:#9C3EDA;--shiki-dark:#C792EA">reason</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">:</span><span style="color:#39ADB5;--shiki-dark:#89DDFF"> "</span><span style="color:#91B859;--shiki-dark:#C3E88D">Cannot initialize WeatherVariable from invalid String value</span></span>
<span class="line"><span style="color:#91B859;--shiki-dark:#C3E88D">	    tempeture_2m for key hourly</span><span style="color:#39ADB5;--shiki-dark:#89DDFF">"</span><span style="color:#90A4AE;--shiki-dark:#EEFFFF"> </span></span>
<span class="line"><span style="color:#39ADB5;--shiki-dark:#89DDFF">}</span></span></code></pre><!----><!---->
        </div>
    </div>
</div>

---

<div class="mt-6 md:mt-12"><a href="#weather_variable_documentation">
        <h2 id="weather_variable_documentation" class="text-2xl md:text-3xl">Weather variable documentation</h2>
    </a>
    <div class="mt-3 md:mt-6">
        <h3 class="text-xl md:text-2xl">WMO Weather interpretation codes (WW)</h3>
        <div class="-mx-6 overflow-auto md:ml-0 lg:mx-0">
            <table
                class="[&amp;_tr]:border-border mx-6 mt-2 w-full min-w-[450px] caption-bottom text-left md:mt-4 md:ml-0 lg:mx-0 [&amp;_td]:px-1 [&amp;_td]:py-2 [&amp;_th]:py-2 [&amp;_th]:pr-2 [&amp;_tr]:border-b">
                <thead>
                    <tr>
                        <th scope="col">Code</th>
                        <th scope="col">Description</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="row">0</th>
                        <td>Clear sky</td>
                    </tr>
                    <tr>
                        <th scope="row">1, 2, 3</th>
                        <td>Mainly clear, partly cloudy, and overcast</td>
                    </tr>
                    <tr>
                        <th scope="row">45, 48</th>
                        <td>Fog and depositing rime fog</td>
                    </tr>
                    <tr>
                        <th scope="row">51, 53, 55</th>
                        <td>Drizzle: Light, moderate, and dense intensity</td>
                    </tr>
                    <tr>
                        <th scope="row">56, 57</th>
                        <td>Freezing Drizzle: Light and dense intensity</td>
                    </tr>
                    <tr>
                        <th scope="row">61, 63, 65</th>
                        <td>Rain: Slight, moderate and heavy intensity</td>
                    </tr>
                    <tr>
                        <th scope="row">66, 67</th>
                        <td>Freezing Rain: Light and heavy intensity</td>
                    </tr>
                    <tr>
                        <th scope="row">71, 73, 75</th>
                        <td>Snow fall: Slight, moderate, and heavy intensity</td>
                    </tr>
                    <tr>
                        <th scope="row">77</th>
                        <td>Snow grains</td>
                    </tr>
                    <tr>
                        <th scope="row">80, 81, 82</th>
                        <td>Rain showers: Slight, moderate, and violent</td>
                    </tr>
                    <tr>
                        <th scope="row">85, 86</th>
                        <td>Snow showers slight and heavy</td>
                    </tr>
                    <tr>
                        <th scope="row">95 *</th>
                        <td>Thunderstorm: Slight or moderate</td>
                    </tr>
                    <tr>
                        <th scope="row">96, 99 *</th>
                        <td>Thunderstorm with slight and heavy hail</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <p class="text-muted-foreground mt-2">(*) Thunderstorm forecast with hail is only available in Central Europe
        </p>
    </div>
</div>