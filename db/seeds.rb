if Rails.env.development? && Project.none?
  Project.create!(name: "Mobile launch", lead: "Ari", pinned: true)
  Project.create!(name: "Warehouse move", lead: "Jules", pinned: false)
  Project.create!(name: "Brand refresh", lead: "Mina", pinned: false)
  Project.create!(name: "Partner API", lead: "Kai", pinned: false)
  Project.create!(name: "Help center", lead: "Ari", pinned: false)
  Project.create!(name: "New office", lead: "Mina", pinned: false)
  Project.order(:id).each_with_index do |project, i|
    next if i == 2

    %w[Discovery Pilot Release].each_with_index do |name, j|
      project.milestones.create!(name: name, done: j < i % 4)
    end
  end
end
