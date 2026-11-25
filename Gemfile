source "https://rubygems.org"

# Matches the Jekyll version and plugins GitHub Pages uses in production.
gem "github-pages", "~> 232", group: :jekyll_plugins

group :jekyll_plugins do
  gem "jekyll-feed"
  gem "jekyll-include-cache"
  gem "jekyll-paginate"
  gem "jekyll-remote-theme"
end

# Needed for `jekyll serve` on Ruby 3+.
gem "webrick"

# Silence build warnings on newer Ruby / Faraday.
gem "bigdecimal"
gem "faraday-retry"

# Windows doesn't ship timezone data or native file watching.
platforms :windows, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end
gem "wdm", "~> 0.1", platforms: [:windows]
