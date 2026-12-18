### Data Set for Testing

Test Input	        Expected Location / ISP	                                What It Tests
8.8.8.8	            Mountain View, CA (Google LLC)	                        Standard 1-digit octets & US West Coast timezone (UTC -08:00)
1.1.1.1	            Research / Los Angeles, US (Cloudflare, Inc.)	        Minimal digits (1.1.1.1) & missing/empty postal code handling
208.67.222.222	    San Francisco, CA (Cisco OpenDNS)	                    3-digit octets (208, 222)
185.199.108.153	    Amsterdam / San Francisco (GitHub / Fastly)	            International/CDN routing
13.107.42.14	    Redmond / Seattle, WA (Microsoft Corporation)	        Mixed 2-digit and 3-digit octets
202.12.27.33	    Tokyo, Japan (APNIC)	                                International timezone (UTC +09:00) & non-US location


### Invalid Inputs

Test Input	            Reason It Should Fail
(Empty / spaces only)	Blank input check
192.168.1	            Only 3 octets instead of 4
192.168.1.1.1	        5 octets instead of 4
1234.12.12.12	        4 digits in the first group (exceeds {1,3})
8.8.8.a	                Contains non-numeric characters
google.com	            Domain name (blocked by your IP-only regex)
http://8.8.8	        Includes protocol prefix
999.999.999.999	        could not find location for that IP address