"use client";
import solanaProjects from "@/data/solana_projects.json";
import { useState, useMemo, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Twitter } from "lucide-react";

interface SolanaProject {
  name: string;
  category: string;
  team: {
    name: string;
    twitter: string;
  };
  activelyMaintained: boolean;
  githubUrl: string;
}

const projectsData: SolanaProject[] = solanaProjects;

export default function AwesomeSolana() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Get unique categories for the filter dropdown
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(projectsData.map((project) => project.category))
    );
    return uniqueCategories.sort();
  }, []);

  const filteredProjects = useMemo(() => {
    const filtered = projectsData.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.team.name.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "all" || project.category === selectedCategory;

      const passes = matchesSearch && matchesCategory;

      return passes;
    });

    return filtered;
  }, [searchTerm, selectedCategory]);

  // Add this effect to track when the component renders
  useEffect(() => {}, [selectedCategory, searchTerm, filteredProjects.length]);

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">AwesomeSolana</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A curated list of open-source Solana projects to help you build on
            the fastest blockchain
          </p>
        </div>

        {/* Debug Info - Remove this in production */}

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle>Explore Projects</CardTitle>
            <CardDescription>
              Search and filter through {projectsData.length} curated Solana
              projects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search projects by name or category..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full"
                />
              </div>
              <div className="sm:w-64">
                <Select
                  value={selectedCategory}
                  onValueChange={(value) => {
                    setSelectedCategory(value);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <Card>
          <CardHeader>
            <CardTitle>Projects ({filteredProjects.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-semibold">
                      Project Name
                    </TableHead>
                    <TableHead className="font-semibold">Category</TableHead>
                    <TableHead className="font-semibold">Team</TableHead>
                    <TableHead className="font-semibold">
                      Team Twitter
                    </TableHead>
                    <TableHead className="font-semibold text-center">
                      Maintained
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProjects.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="text-center py-8 text-muted-foreground"
                      >
                        No projects found matching your criteria
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredProjects.map((project, index) => (
                      <TableRow
                        key={`${project.name}-${index}`}
                        className="hover:bg-muted/50 transition-colors"
                      >
                        <TableCell className="font-medium">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-primary hover:underline"
                          >
                            <Github className="h-4 w-4" />
                            {project.name}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className="whitespace-nowrap"
                          >
                            {project.category}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">
                          {project.team.name}
                        </TableCell>
                        <TableCell>
                          <a
                            href={project.team.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-blue-500 hover:underline"
                          >
                            <Twitter className="h-4 w-4" />@
                            {project.team.twitter.split("/").pop()}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </TableCell>
                        <TableCell className="text-center">
                          {project.activelyMaintained ? (
                            <span className="text-green-600 text-lg">✅</span>
                          ) : (
                            <span className="text-red-600 text-lg">❌</span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground">
          <p>
            Built with Next.js and shadcn/ui • Contribute on{" "}
            <a
              href="https://github.com"
              className="text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
