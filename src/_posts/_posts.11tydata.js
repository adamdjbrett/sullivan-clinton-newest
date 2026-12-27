export default {
  layout: "single",
  author_profile: true,
  read_time: true,
  share: true,
  related: true,
  permalink: "{% for category in categories %}{{ category | slug }}/{% endfor %}{{ page.fileSlug | trim_dashes }}/index.html",
};
