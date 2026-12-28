# frozen_string_literal: true

# Exposes the web challenge flag (a build secret) as site.challenge_flag
Jekyll::Hooks.register :site, :after_init do |site|
  site.config['challenge_flag'] = ENV.fetch('NEXT_PUBLIC_FLAG', '')
end
