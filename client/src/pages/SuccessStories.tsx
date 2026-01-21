import { useQuery, useMutation } from "@tanstack/react-query";
import { SuccessStory, InsertSuccessStory } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertSuccessStorySchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import { Star, MessageSquare } from "lucide-react";

export default function SuccessStoriesPage() {
  const { toast } = useToast();
  const { data: stories, isLoading } = useQuery<SuccessStory[]>({
    queryKey: ["/api/success-stories"],
  });

  const form = useForm<InsertSuccessStory>({
    resolver: zodResolver(insertSuccessStorySchema),
    defaultValues: {
      userName: "",
      story: "",
      rating: 5,
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertSuccessStory) => {
      const res = await apiRequest("POST", "/api/success-stories", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/success-stories"] });
      form.reset();
      toast({
        title: "Success!",
        description: "Thank you for sharing your story.",
      });
    },
  });

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" className="hover-elevate">← Back</Button>
            </Link>
            <h1 className="text-3xl font-bold">Community Stories</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-primary" />
                Share Your Story
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit((data) => mutation.mutate(data))} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="userName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="story"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Story</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="How did this website help you?" 
                            className="min-h-[120px]"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={mutation.isPending}>
                    {mutation.isPending ? "Submitting..." : "Post Story"}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <h2 className="text-xl font-bold">Recent Updates</h2>
            {isLoading ? (
              <p>Loading stories...</p>
            ) : stories?.length === 0 ? (
              <p className="text-muted-foreground">No stories yet. Be the first to share!</p>
            ) : (
              stories?.map((story) => (
                <Card key={story.id} className="hover-elevate">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">{story.userName}</CardTitle>
                      <div className="flex text-amber-500">
                        {Array.from({ length: story.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground italic">"{story.story}"</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
