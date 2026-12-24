require_relative "../rails_helper"

RSpec.describe "Delivery overview", type: :request do
  let!(:record) { Project.create!(name: "Mobile launch", lead: "Ari", pinned: true) }


  it "lists the saved project" do
    get "/api/projects"
    expect(response).to have_http_status(:ok)
    expect(response.parsed_body.first.fetch("id")).to eq(record.id)
  end

  it "summarizes milestones" do
    record.milestones.create!(name: "Pilot", done: true)
    get "/api/projects"
    expect(response.parsed_body.first["progress"]).to eq("completed" => 1, "total" => 1)
  end
end
